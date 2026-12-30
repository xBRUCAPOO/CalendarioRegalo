// ============================================
// ARMAR EL CALENDARIO
// Lee la carpeta "dias" (una carpeta por día, con la carta y las fotos) y escribe "contenido.js",
// que es lo que muestra la página. Se corre con doble clic en armar.bat (o: node herramienta/armar.js).
// La guía para usarlo está en README.md.
// Los textos se copian TAL CUAL están en cada .md (sangrías, espacios, puntos y renglones vacíos).
// Tus archivos originales nunca se modifican ni se borran.
// ============================================
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");

// ============================================
// ✏️ CONFIGURACIÓN
// ============================================

// true: los días sin nada muestran la carta y la foto de la carpeta "prueba". Poner false antes de regalarlo
const RELLENAR_DIAS_VACIOS = true;
const PESO_MAXIMO_FOTO = 400 * 1024;   // Las fotos más pesadas que esto se publican achicadas
const LADO_MAXIMO = 1600;              // Píxeles del lado más largo de una foto achicada
const CALIDAD_JPG = 85;                // Calidad de la foto achicada (1 a 100)
const CANTIDAD_DIAS = 28;              // Febrero de 2027
const DIA_CUMPLE = 18;                 // Para avisar si el cumpleaños sigue vacío

// ============================================
// CARPETAS Y ARCHIVOS
// ============================================

const RAIZ = path.join(__dirname, "..");
const CARPETA_DIAS = path.join(RAIZ, "dias");
const CARPETA_PRUEBA = path.join(RAIZ, "prueba");
const CARPETA_DIBUJOS = path.join(RAIZ, "dibujos");
const CARPETA_GENERADO = path.join(RAIZ, "generado");   // Fotos achicadas (la maneja este programa)
const SALIDA = path.join(RAIZ, "contenido.js");
const INDEX = path.join(RAIZ, "index.html");

const EXTENSIONES_FOTO = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"];
const ARCHIVOS_DEL_SISTEMA = /^(\.|~\$)|^(desktop\.ini|thumbs\.db)$/i;

const errores = [];               // Con un solo error no se escribe nada: queda lo último que funcionó
const avisos = [];                // No frenan, pero conviene mirarlos
const fotosGeneradas = new Set(); // Nombres de las fotos achicadas que se siguen usando

// ============================================
// AYUDAS
// ============================================

const dosCifras = (n) => String(n).padStart(2, "0");
const relativa = (ruta) => path.relative(RAIZ, ruta).split(path.sep).join("/");
const huellaDe = (datos) => crypto.createHash("sha1").update(datos).digest("hex").slice(0, 8);
// Dirección para la página: cada parte codificada, así funcionan los nombres con espacios, tildes o "#"
const direccionDe = (ruta) => relativa(ruta).split("/").map(encodeURIComponent).join("/");
const sinTildes = (texto) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const esArchivo = (ruta) => fs.existsSync(ruta) && fs.statSync(ruta).isFile();
const porNombre = (a, b) => a.localeCompare(b, "es", { numeric: true });   // "foto2" va antes que "foto10"

// Lee un archivo de texto en UTF-8 (o UTF-16) y unifica los saltos de renglón
function leerTexto(ruta) {
    const datos = fs.readFileSync(ruta);
    let texto;
    if (datos[0] === 0xff && datos[1] === 0xfe) {
        texto = datos.toString("utf16le");
    } else {
        try {
            texto = new TextDecoder("utf-8", { fatal: true }).decode(datos);
        } catch (error) {
            errores.push(`${relativa(ruta)}: no está guardado en UTF-8 (en el Bloc de notas: "Guardar como" → Codificación: UTF-8).`);
            return "";
        }
    }
    return texto.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
}

// Saca SOLO los renglones vacíos del principio y del final: las sangrías y los espacios de adentro quedan
function recortar(renglones) {
    let desde = 0;
    let hasta = renglones.length;
    while (desde < hasta && !renglones[desde].trim()) desde++;
    while (hasta > desde && !renglones[hasta - 1].trim()) hasta--;
    return renglones.slice(desde, hasta).join("\n");
}

// Separa un .md en sus secciones: "# TITULO", "# DESCRIPCION", etc. Todo lo que sigue a cada encabezado es
// de esa sección. Un "# Algo" que no sea una de las secciones permitidas queda como texto (es un subtítulo)
function leerSecciones(ruta, permitidas) {
    const partes = {};
    let actual = null;
    let hayTextoSuelto = false;
    leerTexto(ruta).split("\n").forEach((renglon) => {
        const encabezado = renglon.match(/^#[ \t]*(\p{L}+)[ \t]*:?[ \t]*$/u);
        const nombre = encabezado ? sinTildes(encabezado[1]) : "";
        if (permitidas.includes(nombre)) {
            if (partes[nombre]) errores.push(`${relativa(ruta)}: "# ${nombre.toUpperCase()}" está dos veces.`);
            partes[nombre] = [];
            actual = nombre;
        } else if (actual) {
            partes[actual].push(renglon);
        } else if (renglon.trim()) {
            hayTextoSuelto = true;
        }
    });
    if (hayTextoSuelto) {
        errores.push(`${relativa(ruta)}: hay texto antes del primer encabezado (tiene que empezar con "# TITULO").`);
    }
    Object.keys(partes).forEach((nombre) => { partes[nombre] = recortar(partes[nombre]); });
    return partes;
}

// ============================================
// FOTOS
// ============================================

// Código de PowerShell que achica una foto con lo que trae Windows (sin instalar nada).
// Respeta la orientación con la que se sacó (dato EXIF 274). Solo usa comillas simples a propósito
const CODIGO_ACHICAR = `
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$foto = [System.Drawing.Image]::FromFile($env:FOTO_ENTRADA)
if ($foto.PropertyIdList -contains 274) {
    $giros = @{ 2 = 'RotateNoneFlipX'; 3 = 'Rotate180FlipNone'; 4 = 'Rotate180FlipX'; 5 = 'Rotate90FlipX'; 6 = 'Rotate90FlipNone'; 7 = 'Rotate270FlipX'; 8 = 'Rotate270FlipNone' }
    $orientacion = [int][System.BitConverter]::ToUInt16($foto.GetPropertyItem(274).Value, 0)
    if ($giros.ContainsKey($orientacion)) { $foto.RotateFlip([System.Drawing.RotateFlipType]$giros[$orientacion]) }
}
$escala = [Math]::Min(1.0, [double]$env:FOTO_LADO / [Math]::Max($foto.Width, $foto.Height))
$ancho = [int][Math]::Round($foto.Width * $escala)
$alto = [int][Math]::Round($foto.Height * $escala)
$lienzo = New-Object System.Drawing.Bitmap $ancho, $alto
$dibujo = [System.Drawing.Graphics]::FromImage($lienzo)
$dibujo.Clear([System.Drawing.Color]::White)
$dibujo.InterpolationMode = 'HighQualityBicubic'
$dibujo.PixelOffsetMode = 'HighQuality'
$dibujo.DrawImage($foto, 0, 0, $ancho, $alto)
$jpg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ajustes = New-Object System.Drawing.Imaging.EncoderParameters 1
$ajustes.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]$env:FOTO_CALIDAD)
$lienzo.Save($env:FOTO_SALIDA, $jpg, $ajustes)
$dibujo.Dispose(); $lienzo.Dispose(); $foto.Dispose()
`;

function achicar(entrada, salida) {
    fs.mkdirSync(CARPETA_GENERADO, { recursive: true });
    execFileSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", CODIGO_ACHICAR], {
        stdio: "pipe",
        env: {
            ...process.env,
            FOTO_ENTRADA: entrada,
            FOTO_SALIDA: salida,
            FOTO_LADO: String(LADO_MAXIMO),
            FOTO_CALIDAD: String(CALIDAD_JPG)
        }
    });
}

// Dirección con la que la página va a pedir la foto. Si es pesada, se publica una copia achicada (en "generado").
// El "?v=..." (o la huella en el nombre) cambia cuando cambia la foto: así el celular no muestra la vieja
function prepararFoto(ruta, prefijo) {
    const datos = fs.readFileSync(ruta);
    const huella = huellaDe(datos);
    const extension = path.extname(ruta).toLowerCase();
    if (datos.length > PESO_MAXIMO_FOTO) {
        if ([".jpg", ".jpeg", ".png"].includes(extension)) {
            const base = sinTildes(path.parse(ruta).name).replace(/[^a-z0-9]+/g, "-");
            const nombre = `${prefijo}-${base}-${huella}.jpg`;
            const salida = path.join(CARPETA_GENERADO, nombre);
            try {
                if (!esArchivo(salida)) achicar(ruta, salida);
                fotosGeneradas.add(nombre);
                if (fs.statSync(salida).size < datos.length) return direccionDe(salida);
            } catch (error) {
                const detalle = String(error.stderr || error.message).trim().split("\n")[0];
                avisos.push(`${relativa(ruta)}: no la pude achicar, va como está (${detalle}).`);
            }
        } else {
            avisos.push(`${relativa(ruta)}: pesa ${Math.round(datos.length / 1024)} KB y ese formato no lo sé achicar (guardala como .jpg).`);
        }
    }
    return `${direccionDe(ruta)}?v=${huella}`;
}

// ============================================
// UNA CARPETA DE DÍA (también sirve para la carpeta "prueba")
// ============================================

// "# DIBUJO": busca primero en la carpeta del día y después en "dibujos"
function buscarDibujo(nombre, carpeta) {
    return [path.join(carpeta, nombre), path.join(CARPETA_DIBUJOS, nombre), path.join(RAIZ, nombre)].find(esArchivo);
}

function leerCarpeta(carpeta, prefijo) {
    const dia = { texto: "", carta: null, fotos: [] };
    const entradas = fs.readdirSync(carpeta, { withFileTypes: true }).filter((e) => !ARCHIVOS_DEL_SISTEMA.test(e.name));
    entradas.filter((e) => !e.isFile()).forEach((e) => {
        avisos.push(`${relativa(path.join(carpeta, e.name))}: las carpetas dentro de un día no se miran.`);
    });

    let carta = "";
    let mensaje = "";
    const fotos = [];
    const textos = new Map();   // nombre sin extensión (en minúsculas) → archivo .md de una foto
    entradas.filter((e) => e.isFile()).map((e) => e.name).sort(porNombre).forEach((nombre) => {
        const extension = path.extname(nombre).toLowerCase();
        if (nombre.toLowerCase() === "carta.md") carta = nombre;
        else if (nombre.toLowerCase() === "mensaje.md") mensaje = nombre;
        else if (extension === ".md") textos.set(path.parse(nombre).name.toLowerCase(), nombre);
        else if (EXTENSIONES_FOTO.includes(extension)) fotos.push(nombre);
        else errores.push(`${relativa(path.join(carpeta, nombre))}: no sé qué hacer con este archivo (las cartas van en "carta.md" y las fotos en .jpg, .png o .webp).`);
    });

    // CARTA
    if (carta) {
        const ruta = path.join(carpeta, carta);
        const partes = leerSecciones(ruta, ["titulo", "descripcion", "dibujo"]);
        if (!partes.descripcion) errores.push(`${relativa(ruta)}: falta el texto de la carta (va debajo de "# DESCRIPCION").`);
        if (!partes.titulo) avisos.push(`${relativa(ruta)}: la carta no tiene título.`);
        dia.carta = { titulo: partes.titulo || "", texto: partes.descripcion || "" };
        if (partes.dibujo) {
            const dibujo = buscarDibujo(partes.dibujo.trim(), carpeta);
            if (dibujo) {
                dia.carta.dibujo = `${direccionDe(dibujo)}?v=${huellaDe(fs.readFileSync(dibujo))}`;
                // Si el dibujo está en la carpeta del día, no cuenta como foto
                const indice = fotos.findIndex((nombre) => path.join(carpeta, nombre).toLowerCase() === dibujo.toLowerCase());
                if (indice !== -1) fotos.splice(indice, 1);
            } else {
                errores.push(`${relativa(ruta)}: no encuentro el dibujo "${partes.dibujo.trim()}" (ni en la carpeta del día ni en "dibujos").`);
            }
        }
    }

    // FOTOS, en orden de nombre
    fotos.forEach((nombre) => {
        const ruta = path.join(carpeta, nombre);
        const clave = path.parse(nombre).name.toLowerCase();
        const texto = textos.get(clave);
        textos.delete(clave);
        const partes = texto ? leerSecciones(path.join(carpeta, texto), ["titulo", "descripcion", "fecha", "alt"]) : {};
        if (!texto) avisos.push(`${relativa(ruta)}: no tiene su .md con el mismo nombre (sale sin título ni descripción).`);
        const titulo = partes.titulo || "";
        dia.fotos.push({
            imagen: prepararFoto(ruta, prefijo),
            alt: partes.alt || titulo.replace(/[*_~=]/g, "") || "Foto",
            titulo,
            fecha: (partes.fecha || "").trim(),
            descripcion: partes.descripcion || ""
        });
    });
    textos.forEach((nombre) => {
        errores.push(`${relativa(path.join(carpeta, nombre))}: no hay una foto que se llame igual (si es la carta, tiene que llamarse "carta.md").`);
    });

    // MENSAJE (opcional): la frase que va debajo del título del regalo, en lugar de la ayuda automática
    if (mensaje) dia.texto = recortar(leerTexto(path.join(carpeta, mensaje)).split("\n"));

    return dia;
}

// ============================================
// SALIDA
// ============================================

function armarArchivo(dias, prueba) {
    const sangrar = (valor) => JSON.stringify(valor, null, 4);
    const lineas = [
        "// ARCHIVO GENERADO por herramienta/armar.js a partir de la carpeta \"dias\".",
        "// NO EDITAR A MANO: se pisa cada vez que se corre armar.bat.",
        "(function () {"
    ];
    if (prueba) lineas.push("// Contenido de prueba para los días que todavía están vacíos", `const PRUEBA = ${sangrar(prueba)};`, "");
    lineas.push(
        "// Un elemento por día, del 1 al 28",
        "window.CONTENIDO = [",
        dias.map((dia, i) => `/* ${dosCifras(i + 1)} */ ${dia ? sangrar(dia) : "PRUEBA"}`).join(",\n"),
        "];",
        "})();",
        ""
    );
    return lineas.join("\n");
}

// Si cambió el contenido: el "?v=" de contenido.js (para que el celular baje el nuevo), la versión y la fecha del pie
function actualizarIndex(huella) {
    let html = fs.readFileSync(INDEX, "utf8");
    const actual = html.match(/contenido\.js\?v=([^"]*)"/);
    if (!actual) {
        avisos.push("index.html no tiene la línea que carga contenido.js: no se actualizó la versión.");
        return "";
    }
    if (actual[1] === huella) return "";
    let version = "";
    html = html.replace(actual[0], `contenido.js?v=${huella}"`);
    html = html.replace(/<span>v(\d+)\.(\d+)<\/span>/, (_, mayor, menor) => {
        version = `v${mayor}.${Number(menor) + 1}`;
        return `<span>${version}</span>`;
    });
    const hoy = new Date();
    const [anio, mes, diaDelMes] = [hoy.getFullYear(), dosCifras(hoy.getMonth() + 1), dosCifras(hoy.getDate())];
    html = html.replace(/<time datetime="[^"]*">[^<]*<\/time>/,
        `<time datetime="${anio}-${mes}-${diaDelMes}">${diaDelMes}/${mes}/${anio}</time>`);
    fs.writeFileSync(INDEX, html);
    return version;
}

// Borra las copias achicadas que ya no usa ningún día (solo las que creó este programa)
function limpiarGenerado() {
    if (!fs.existsSync(CARPETA_GENERADO)) return;
    fs.readdirSync(CARPETA_GENERADO)
        .filter((nombre) => /^(\d\d|prueba)-.*-[0-9a-f]{8}\.jpg$/.test(nombre) && !fotosGeneradas.has(nombre))
        .forEach((nombre) => fs.unlinkSync(path.join(CARPETA_GENERADO, nombre)));
}

// "3, 4, 5, 7" → "3 a 5, 7"
function resumirDias(numeros) {
    const tramos = [];
    numeros.forEach((n) => {
        const ultimo = tramos[tramos.length - 1];
        if (ultimo && n === ultimo[1] + 1) ultimo[1] = n;
        else tramos.push([n, n]);
    });
    return tramos.map(([a, b]) => (a === b ? `${a}` : b === a + 1 ? `${a}, ${b}` : `${a} a ${b}`)).join(", ");
}

// ============================================
// PROGRAMA
// ============================================

function principal() {
    // Las 28 carpetas quedan listas para dejar archivos adentro
    for (let n = 1; n <= CANTIDAD_DIAS; n++) fs.mkdirSync(path.join(CARPETA_DIAS, dosCifras(n)), { recursive: true });
    fs.readdirSync(CARPETA_DIAS, { withFileTypes: true }).forEach((entrada) => {
        if (ARCHIVOS_DEL_SISTEMA.test(entrada.name)) return;
        const numero = Number(entrada.name);
        if (entrada.isDirectory() && /^\d\d$/.test(entrada.name) && numero >= 1 && numero <= CANTIDAD_DIAS) return;
        errores.push(`dias/${entrada.name}: adentro de "dias" solo van las carpetas 01 a ${CANTIDAD_DIAS}.`);
    });

    const dias = [];
    const vacios = [];
    const propios = [];
    for (let n = 1; n <= CANTIDAD_DIAS; n++) {
        const dia = leerCarpeta(path.join(CARPETA_DIAS, dosCifras(n)), dosCifras(n));
        if (dia.carta || dia.fotos.length) {
            dias.push(dia);
            propios.push({ n, dia });
        } else {
            vacios.push(n);
            // Vacío: va el de prueba (null) o, sin relleno, un día sin nada
            dias.push(RELLENAR_DIAS_VACIOS ? null : dia);
        }
    }
    let prueba = null;
    if (RELLENAR_DIAS_VACIOS && vacios.length) {
        if (fs.existsSync(CARPETA_PRUEBA)) prueba = leerCarpeta(CARPETA_PRUEBA, "prueba");
        else errores.push('Falta la carpeta "prueba" (o poné RELLENAR_DIAS_VACIOS = false en herramienta/armar.js).');
    }

    if (errores.length) {
        console.log("\nNO SE ARMÓ NADA. Hay que corregir esto:\n");
        errores.forEach((error) => console.log(`  ✖ ${error}`));
        avisos.forEach((aviso) => console.log(`  ! ${aviso}`));
        process.exitCode = 1;
        return;
    }

    const archivo = armarArchivo(dias, prueba);
    fs.writeFileSync(SALIDA, archivo);
    const version = actualizarIndex(huellaDe(archivo));
    limpiarGenerado();

    console.log("\nDÍAS CON CONTENIDO TUYO\n");
    propios.forEach(({ n, dia }) => {
        const partes = [];
        if (dia.carta) partes.push(`carta "${dia.carta.titulo.replace(/\n/g, " ")}"`);
        if (dia.fotos.length) partes.push(`${dia.fotos.length} ${dia.fotos.length === 1 ? "foto" : "fotos"}`);
        console.log(`  ${dosCifras(n)}  ${partes.join(" + ")}`);
    });
    console.log(`\n  Total: ${propios.length} de ${CANTIDAD_DIAS}`);
    if (vacios.length) {
        console.log(`\n  Faltan (${RELLENAR_DIAS_VACIOS ? "muestran la prueba" : "quedan sin nada"}): ${resumirDias(vacios)}`);
        if (vacios.includes(DIA_CUMPLE)) console.log(`  ¡Ojo! El ${DIA_CUMPLE} (su cumple) todavía no tiene nada.`);
    }
    if (avisos.length) {
        console.log("\nPARA MIRAR\n");
        avisos.forEach((aviso) => console.log(`  ! ${aviso}`));
    }
    console.log(version ? `\nListo: se actualizó la página (${version}).` : "\nListo: no había cambios.");
}

principal();
