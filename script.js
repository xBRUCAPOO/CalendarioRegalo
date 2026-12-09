// ============================================
// CALENDARIO DE FEBRERO · UNA SORPRESA POR DÍA
// 0) Ventana de bienvenida (solo la primera vez).
// 1) Contraseña (solo la primera vez): un casillero por dígito. Queda guardada en el navegador.
// 2) Calendario de febrero 2027: los días que ya llegaron se pueden abrir (también los pasados que
//    no se abrieron); los que todavía no llegaron están bloqueados con candado.
// 3) Al abrir un día nuevo: la caja de regalo sube, se sacude, se abre y salen las cosas del día en un
//    carrusel (se pasa deslizando de costado; en la compu, también con flechas que deslizan animado):
//    - Carta: aparece en un sobre cerrado. (v1.8) Hay que tocar el sello: se parte en pedazos que se caen y
//      recién ahí el sobre se agranda y se abre la solapa (solo la primera vez: después el sobre queda abierto
//      y se toca en cualquier parte), sale la carta doblada, se despliega y se lee.
//    - Fotos: con marco de papel, título y fecha abajo. Tocando la foto se ve sola en grande; tocando el
//      marco blanco se da vuelta y atrás tiene una descripción.
//    La carta y la foto en grande se cierran tocando afuera (la carta se vuelve a doblar y entra al sobre,
//    que queda como "Volver a leer"). En el calendario, un sobrecito rojo marca las cartas sin leer.
// 4) El 18 de febrero (cumpleaños): frase especial, caja dorada, torta con velas para soplar,
//    globos, confeti y recién después la carta y las fotos.
// Estética y animaciones del proyecto anterior (estilo Duolingo: resortes, labios 3D, chispas),
// en versión tranquila. Todos los colores se leen del :root en style.css.
// ============================================

// ============================================
// CONFIGURACIÓN
// ============================================

const ANIO_CALENDARIO = 2027;        // Año del febrero del calendario
const MES_CALENDARIO = 1;            // Mes como lo cuenta JavaScript: 0 = enero, 1 = febrero
const NOMBRE_MES = "febrero";
const DIA_CUMPLE = 18;               // Día con la animación especial de cumpleaños

// Contraseña que se pide solo la primera vez (un casillero por dígito)
const CLAVE_CORRECTA = "7355608";
// ✏️ Texto chiquito arriba de los casilleros de la contraseña
const ETIQUETA_CLAVE = "La contraseña secreta que te di";

// ✏️ Textos del cumpleaños
const TEXTO_INTRO_CUMPLE = "Hoy es un día muy especial";   // Aparece en el centro antes de la caja dorada
const TITULO_CUMPLE = "¡Feliz cumpleaños!";
const TEXTO_SOPLAR = "Pedí un deseo y soplá las velitas";
const TEXTO_DESEO = "¡Que se cumpla todo lo que pediste!";

// Sorpresa de reserva: solo se muestra si un día no tiene ni carta ni fotos
const IMAGEN_SORPRESA = "favicon.svg";
const TEXTO_SORPRESA = "Tu sorpresa del día";

// ✏️ Firma de TODAS las cartas (el salto de línea "\n" pone "Bruu" abajo de "Siempre tuyo:").
// (v1.7) Siempre es esta (las cartas no la cambian) y siempre queda fija abajo a la derecha de la hoja
const FIRMA_CARTA = "Siempre tuyo:\nBruu";

// ✏️ Texto debajo del sobre en el carrusel: antes de leer la carta y después de leerla al menos una vez
// (v1.8) Antes decía "Una carta para vos": ahora aclara que el sobre se abre tocando el sello
const ETIQUETA_SOBRE = "Tocá el sello para abrirla";
const ETIQUETA_SOBRE_LEIDO = "Volver a leer";

// ============================================
// PRUEBA: FOTOS Y CARTAS DE EJEMPLO (reemplazar por las de verdad)
// Las fotos son dibujos de la carpeta "fotos". Las cartas son los .json de prueba de la carpeta "cartas"
// (las de verdad van a salir de los .docx, una por archivo).
// ============================================

// ✏️ Cada foto lleva:
//   imagen: archivo (ej: "fotos/playa.jpg"). Conviene achicarlas a ~1200 px de ancho para que carguen rápido
//   alt: qué se ve en la foto (lo leen los lectores de pantalla)
//   titulo y fecha: lo que va escrito abajo del marco (la fecha es texto libre, ej: "3 dic 2026")
//   descripcion: lo que se lee al darla vuelta ("\n" = salto de línea)
const FOTOS_PRUEBA = [
    {
        imagen: "fotos/prueba-1.svg",
        alt: "Noche estrellada con luna sobre unas montañas",
        titulo: "Noche de estrellas",
        fecha: "3 dic 2026",
        descripcion: "Foto de prueba.\nAcá va lo que quieras contar de esta foto: dónde estaban, qué pasó ese día o por qué te gusta tanto."
    },
    {
        imagen: "fotos/prueba-2.svg",
        alt: "Atardecer sobre el mar",
        titulo: "Atardecer en la costa",
        fecha: "14 ene 2026",
        descripcion: "Otra descripción de prueba. Si el texto es largo, se puede deslizar hacia abajo dentro del marco sin que se corte nada. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    },
    {
        imagen: "fotos/prueba-3.svg",
        alt: "Un corazón rojo sobre fondo verde",
        titulo: "Nuestro rincón",
        fecha: "28 mar 2026",
        descripcion: "Descripción cortita de prueba."
    },
    {
        imagen: "fotos/prueba-4.svg",
        alt: "Montañas nevadas con cielo violeta",
        titulo: "Un día cualquiera (que no fue cualquiera)",
        fecha: "9 jul 2026",
        descripcion: "Esta foto de prueba es vertical y el título es largo: sirve para ver que el marco se acomoda bien."
    }
];

// (v1.7) CADA CARTA ES UN ARCHIVO .json APARTE, en la carpeta "cartas" (ej: "cartas/dia-01.json").
// En REGALOS, "carta" es la ruta de su archivo. Se baja recién cuando se abre el regalo de ese día.
// ✏️ Formato de cada archivo (la firma NO va: es FIRMA_CARTA, igual para todas y siempre abajo a la derecha):
//   {
//       "titulo": "Hoy pensé en vos",
//       "parrafos": [
//           "Un párrafo con **negrita**, *cursiva*, __subrayado__, ~~tachado~~ y ==remarcado==.",
//           "# Título grande",  "## Título mediano",  "### Título chiquito",
//           "- Un punto de una lista",  "1. Un paso de una lista numerada",
//           "> Una cita o frase destacada",
//           "---",  ← línea separadora
//           "",     ← renglón vacío (un espacio)
//           "Dos renglones\nen el mismo párrafo",
//           { "texto": "Un párrafo centrado", "alinear": "centro" }   ← "centro", "derecha" o "justificado"
//       ]
//   }
//   - Los formatos se pueden mezclar: "**negrita con *cursiva* adentro**" o "***las dos a la vez***"
//   - Para escribir un símbolo tal cual (sin que cambie el formato), se le pone una barra \ adelante.
//     En el .json la barra se escribe doble (el .json también la usa): "\\*así\\*" se ve como *así*
//   - En el .json las comillas dobles del texto se escriben \" y los saltos de renglón \n

// PRUEBA: "prueba-formato.json" muestra todos los formatos juntos
const CARTAS_PRUEBA = [
    "cartas/prueba-1.json",
    "cartas/prueba-2.json",
    "cartas/prueba-3.json",       // Carta larga
    "cartas/prueba-4.json",       // Carta corta
    "cartas/prueba-5.json",
    "cartas/prueba-formato.json"  // Todos los formatos
];

// (v1.9) FOTOS DE VERDAD: cada una con el título y la descripción de su .md (carpeta "fotos")
// La fecha sale de la propia foto (el día que empezó el chat)
// La descripción es la versión larga del .md (cada "\n\n" deja un renglón en blanco entre párrafos)
const FOTO_PRIMEROS_MENSAJES = {
    imagen: "fotos/Foto1.jpeg",
    alt: "Captura de nuestro primer chat: \"Buenas tardes Mely, como andas?\"",
    titulo: "Nuestros primeros mensajes",
    fecha: "3 jul 2026",
    descripcion: "Este día es el comienzo de un mes muy importante, el mes de tu cumpleaños.\nY qué mejor momento para recordar otro comienzo importante, MUY importante, el comienzo de lo nuestro, nuestros primeros mensajes.\n\nTodo lo importante tiene un comienzo. Y este fue el nuestro.\n\nAquel día no éramos capaces de pensar todo lo que vendría después, ni cuántos recuerdos nos esperaban, ninguno tenía confianza a que esto fuera a funcionar. Pero hoy puedo mirar esta foto y reconocer el inicio de algo que jamás quisiera perder.\n\nComienza un mes muy especial, y quería recordándote que también hay un comienzo, un momento y unas simples palabras que siempre van a ser especiales para mí.\n\nGRACIAS POR TODO MI NIÑA❤️"
};

// Atajo para elegir fotos de prueba por número: fotosPrueba(0, 2) = la 1.ª y la 3.ª foto
function fotosPrueba(...indices) {
    return indices.map((i) => FOTOS_PRUEBA[i]);
}

// ✏️ REGALOS: uno por día (en orden, del 1 al 28). Cada día puede tener carta, fotos o las dos:
//   "texto": mensaje debajo del título (si queda vacío, se pone una ayuda: "Tocá el sobre...", etc.)
//   "carta": la ruta del .json de la carta (ej: "cartas/dia-01.json") o null si ese día no hay carta
//   "fotos": lista de fotos (puede ser [] si no hay). Si son varias, se pasan deslizando de costado
// PRUEBA: por ahora todos los días tienen fotos y cartas de ejemplo, repartidas para probar
// todas las combinaciones (solo carta, solo fotos, una foto, muchas fotos, carta larga, etc.)
const REGALOS = [
    /* 01 */ { texto: "", carta: null, fotos: [FOTO_PRIMEROS_MENSAJES] },   // (v1.9) Foto real; la carta sigue siendo la de prueba con todos los formatos
    /* 02 */ { texto: "", carta: null, fotos: fotosPrueba(1, 2, 3) },
    /* 03 */ { texto: "", carta: CARTAS_PRUEBA[1], fotos: [] },
    /* 04 */ { texto: "", carta: CARTAS_PRUEBA[2], fotos: fotosPrueba(2, 0) },
    /* 05 */ { texto: "", carta: null, fotos: fotosPrueba(3) },
    /* 06 */ { texto: "", carta: CARTAS_PRUEBA[3], fotos: [] },
    /* 07 */ { texto: "", carta: CARTAS_PRUEBA[4], fotos: fotosPrueba(0, 1, 2, 3) },
    /* 08 */ { texto: "", carta: CARTAS_PRUEBA[0], fotos: fotosPrueba(1) },
    /* 09 */ { texto: "", carta: null, fotos: fotosPrueba(2, 3) },
    /* 10 */ { texto: "", carta: CARTAS_PRUEBA[1], fotos: [] },
    /* 11 */ { texto: "", carta: CARTAS_PRUEBA[2], fotos: fotosPrueba(3) },
    /* 12 */ { texto: "", carta: CARTAS_PRUEBA[3], fotos: fotosPrueba(0, 2) },
    /* 13 */ { texto: "", carta: null, fotos: fotosPrueba(1) },
    /* 14 */ { texto: "", carta: CARTAS_PRUEBA[4], fotos: fotosPrueba(0, 1, 2) },
    /* 15 */ { texto: "", carta: CARTAS_PRUEBA[5], fotos: [] },
    /* 16 */ { texto: "", carta: null, fotos: fotosPrueba(3, 1) },
    /* 17 */ { texto: "", carta: CARTAS_PRUEBA[1], fotos: fotosPrueba(2) },
    /* 18 */ { texto: "", carta: CARTAS_PRUEBA[2], fotos: fotosPrueba(0, 1, 2, 3) }, // Cumpleaños
    /* 19 */ { texto: "", carta: CARTAS_PRUEBA[3], fotos: fotosPrueba(1) },
    /* 20 */ { texto: "", carta: CARTAS_PRUEBA[4], fotos: [] },
    /* 21 */ { texto: "", carta: null, fotos: fotosPrueba(2, 0) },
    /* 22 */ { texto: "", carta: CARTAS_PRUEBA[0], fotos: fotosPrueba(3) },
    /* 23 */ { texto: "", carta: CARTAS_PRUEBA[1], fotos: [] },
    /* 24 */ { texto: "", carta: CARTAS_PRUEBA[2], fotos: fotosPrueba(0, 3) },
    /* 25 */ { texto: "", carta: null, fotos: fotosPrueba(1) },
    /* 26 */ { texto: "", carta: CARTAS_PRUEBA[3], fotos: fotosPrueba(2) },
    /* 27 */ { texto: "", carta: CARTAS_PRUEBA[4], fotos: [] },
    /* 28 */ { texto: "", carta: CARTAS_PRUEBA[0], fotos: fotosPrueba(0, 1, 2, 3) }
];

// Cantidad de días del mes (28 en febrero de 2027)
const DIAS_DEL_MES = new Date(ANIO_CALENDARIO, MES_CALENDARIO + 1, 0).getDate();
const DIAS_SEMANA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

// Lo que se guarda en el navegador: si ya puso la contraseña y qué días abrió
const CLAVE_ACCESO = "calendario-acceso";
const CLAVE_ABIERTOS = "calendario-abiertos";
// Días cuya carta ya se abrió: su sobre queda abierto y la animación del lacre y la solapa no se repite
const CLAVE_CARTAS = "calendario-cartas-abiertas";

// ===== TOPE DE PARTÍCULAS (rendimiento): nunca hay más de 48 a la vez en pantalla =====
const MAX_PARTICULAS = 48;

// ===== AJUSTES DEL CIELO =====
const VELOCIDAD_DERIVA = 7;     // Píxeles por segundo que avanzan las estrellas más cercanas
const FUGAZ_MINIMO = 6;         // Segundos mínimos entre estrellas fugaces
const FUGAZ_MAXIMO = 14;        // Segundos máximos entre estrellas fugaces

// Las animaciones se muestran SIEMPRE, aunque el sistema tenga desactivados los efectos de animación
// (en Windows: Configuración > Accesibilidad > Efectos visuales > "Efectos de animación").
// Antes se leía "prefers-reduced-motion" y en esas PC no se veía ninguna animación.
// Si algún día se quiere volver a respetar esa opción, poner acá:
// window.matchMedia("(prefers-reduced-motion: reduce)").matches
const MOVIMIENTO_REDUCIDO = false;

// Posición horizontal de las 3 velas en el dibujo de la torta (de 200 x 200)
const VELAS_X = [70, 100, 130];

// Control del cielo estrellado: iniciarCielo() completa estas dos funciones.
// pausar() congela las estrellas (no se dibuja nada) y reanudar() las vuelve a mover
const controlCielo = { pausar() {}, reanudar() {} };

// Días ya abiertos (se guardan en el navegador)
const abiertos = new Set();

// Días cuya carta ya se abrió alguna vez (se guardan en el navegador)
const cartasAbiertas = new Set();

// Estado de la ventana del regalo
const estadoRegalo = {
    abierto: false,   // true mientras la ventana del regalo está a la vista
    ocupado: false,   // true mientras corre una animación (evita dobles toques)
    dia: 0,           // Día que se está mostrando
    nuevo: false,     // true si es la primera vez que se abre ese día (al cerrar, se festeja en la grilla)
    fase: ""          // Qué hace el botón: "soplar" | "ver" | "cerrar"
};

// Estado del carrusel del día (sobre con la carta y fotos)
const estadoCarrusel = {
    diapositivas: [], // Las diapositivas del día, en orden
    actual: 0,        // Cuál está en el centro
    observador: null, // Detecta cuál quedó en el centro al deslizar (sin escuchar cada movimiento del scroll)
    listo: false,     // true cuando el carrusel terminó de aparecer (recién ahí responde a los toques)
    deslizando: 0     // Cuadro pendiente del deslizamiento animado de las flechas (0 = no está deslizando)
};

// Estado de la foto ampliada (la foto sola, en grande)
const estadoAmpliada = {
    abierta: false,   // true mientras se ve en grande
    ocupada: false,   // true mientras se anima al abrir o cerrar (evita dobles toques)
    origen: null      // La foto del marco que se tocó (al cerrar, vuelve achicándose hasta ella)
};

// Estado de la carta abierta
const estadoCarta = {
    abierta: false,   // true mientras la carta está a la vista
    ocupada: false,   // true mientras corre la animación del sobre (evita dobles toques)
    sobre: null       // El sobre del carrusel que se tocó (al cerrar, vuelve a aparecer abierto)
};

// Último "día de hoy" dibujado en la grilla (para notar cuando cambia la fecha con la página abierta)
let ultimoDiaMostrado = -1;

document.addEventListener("DOMContentLoaded", () => {
    configurarFinDeEntradas();
    aplicarColorDeTema();
    dibujarPiezas();
    cargarAbiertos();
    cargarCartasAbiertas();
    generarClave();
    generarDias();
    configurarRegalo();
    configurarCarrusel();
    configurarAmpliada();
    configurarCarta();
    if (typeof configurarPrueba === "function") configurarPrueba(); // PRUEBA: se va en el producto final
    iniciarCielo();
    iniciarPantallas();
    vigilarCambioDeDia();
});

// ============================================
// UTILIDADES
// ============================================

// Lee una variable CSS del :root (ej: "--estrella-azul").
// Se guarda la primera lectura: los colores del :root no cambian, y leerlos en medio de una
// animación obligaba al navegador a recalcular estilos (trababa en celulares lentos)
const variablesLeidas = new Map();
function leerVariable(nombre) {
    if (!variablesLeidas.has(nombre)) {
        variablesLeidas.set(nombre, getComputedStyle(document.documentElement).getPropertyValue(nombre).trim());
    }
    return variablesLeidas.get(nombre);
}

// Convierte "#RRGGBB" en "R, G, B" para usar transparencias en el canvas
function hexARgb(hex) {
    const valor = parseInt(hex.replace("#", ""), 16);
    return `${(valor >> 16) & 255}, ${(valor >> 8) & 255}, ${valor & 255}`;
}

// Pone el color de la barra del navegador (celulares) igual al fondo
function aplicarColorDeTema() {
    const meta = document.getElementById("color-tema");
    if (meta) meta.setAttribute("content", leerVariable("--color-fondo"));
}

// Animaciones de ENTRADA (CSS) que, al terminar, dejan al elemento en su estado normal
// (los textos de la carta y los puntitos del carrusel también entran con "entrar-arriba")
const ANIMACIONES_DE_ENTRADA = new Set(["entrar-arriba", "entrar-dia", "saltar-letra", "entrar-boton", "aparecer-caja", "aparecer"]);

// RENDIMIENTO: una animación CSS que termina con "both"/"forwards" deja al elemento como capa aparte
// de la placa de video PARA SIEMPRE. Cuando termina una entrada, el elemento recibe la clase "ya-entro"
// y el CSS le saca la animación dejándolo igual a como quedó: la capa se libera.
// Los grupos que entran de a uno (letras del título, días, contraseña) se liberan TODOS JUNTOS
// cuando termina el último: una sola actualización en vez de una por elemento
function configurarFinDeEntradas() {
    document.addEventListener("animationend", (evento) => {
        if (evento.pseudoElement) return;
        const el = evento.target;
        // Una caja ya se fue: se esconde del todo (deja de ocupar a la placa de video)
        if (evento.animationName === "salir-caja") {
            el.classList.add("caja--fuera");
            return;
        }
        if (!ANIMACIONES_DE_ENTRADA.has(evento.animationName)) return;
        // Letras del título: van agrupadas por palabra, así que se busca la última letra del título entero
        if (el.classList.contains("letra")) {
            const titulo = el.closest(".regalo-titulo");
            if (!titulo) return;
            const letras = titulo.querySelectorAll(".letra");
            if (el === letras[letras.length - 1]) titulo.classList.add("ya-entro");
            return;
        }
        const enGrupo = el.classList.contains("dia") || el.classList.contains("clave");
        if (!enGrupo) el.classList.add("ya-entro");
        else if (!el.nextElementSibling && el.parentElement) el.parentElement.classList.add("ya-entro"); // Terminó el último del grupo
    });
}

// Atajo para buscar por id
function $(id) {
    return document.getElementById(id);
}

// Crea un ícono de Material Symbols (Google Fonts Icons)
function icono(nombre) {
    const span = document.createElement("span");
    span.className = "material-symbols-rounded";
    span.setAttribute("aria-hidden", "true");
    span.textContent = nombre;
    return span;
}

// Crea un elemento con su clase y (si se pasa) su texto: crearElemento("p", "carta-parrafo", "Hola")
function crearElemento(etiqueta, clase = "", texto = "") {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
}

// Número con dos cifras: 3 -> "03"
function dosCifras(n) {
    return String(n).padStart(2, "0");
}

// Primera letra en mayúscula: "jueves" -> "Jueves"
function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Un elemento al azar de una lista
function alAzar(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
}

// Elige un valor de una lista corta (en vez de un número cualquiera): así las partículas de una misma
// explosión terminan en pocos momentos distintos y la página se actualiza menos veces
function unoDe(...valores) {
    return valores[Math.floor(Math.random() * valores.length)];
}

// Vibración cortita (un número = un golpecito; una lista = golpe, pausa, golpe...).
// Solo en celulares Android: el iPhone no deja vibrar desde una página. Si no se puede, no pasa nada
function vibrar(patron) {
    try {
        if (navigator.vibrate) navigator.vibrate(patron);
    } catch (error) {
        // Sin vibración
    }
}

// Espera "ms" milisegundos (para encadenar los pasos de la animación)
function esperar(ms) {
    return new Promise((resolver) => setTimeout(resolver, ms));
}

// ============================================
// ALMACENAMIENTO EN EL NAVEGADOR
// Si el navegador no deja guardar (modo privado, etc.), la página funciona igual mientras esté abierta
// ============================================

function leerAlmacen(clave) {
    try {
        return localStorage.getItem(clave);
    } catch (error) {
        return null;
    }
}

function guardarAlmacen(clave, valor) {
    try {
        localStorage.setItem(clave, valor);
    } catch (error) {
        // No se pudo guardar: sigue funcionando en memoria
    }
}

function borrarAlmacen(clave) {
    try {
        localStorage.removeItem(clave);
    } catch (error) {
        // Nada que borrar
    }
}

// Lee los días abiertos guardados (ignora cualquier valor raro)
function cargarAbiertos() {
    abiertos.clear();
    try {
        const lista = JSON.parse(leerAlmacen(CLAVE_ABIERTOS) || "[]");
        if (Array.isArray(lista)) {
            lista.forEach((dia) => {
                if (Number.isInteger(dia) && dia >= 1 && dia <= DIAS_DEL_MES) abiertos.add(dia);
            });
        }
    } catch (error) {
        // Guardado roto: se empieza de cero
    }
}

function guardarAbiertos() {
    guardarAlmacen(CLAVE_ABIERTOS, JSON.stringify([...abiertos].sort((a, b) => a - b)));
}

// Un regalo se reveló: queda guardado como abierto (aunque recargue la página en medio de la animación)
function marcarAbierto(dia) {
    if (abiertos.has(dia)) return;
    abiertos.add(dia);
    guardarAbiertos();
}

// ============================================
// FECHAS
// ============================================

// "Hoy": la fecha real, o la elegida en el panel de prueba (si todavía existe)
function fechaHoy() {
    const prueba = typeof fechaDePrueba === "function" ? fechaDePrueba() : null;
    return prueba || new Date();
}

// La misma fecha a las 00:00 (para contar días completos)
function inicioDelDia(fecha) {
    return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
}

// Qué día de febrero es hoy: 0 = todavía no empezó febrero · 1 a 28 = ese día · 29 = febrero ya terminó
function diaActual() {
    const hoy = fechaHoy();
    if (hoy < new Date(ANIO_CALENDARIO, MES_CALENDARIO, 1)) return 0;
    if (hoy >= new Date(ANIO_CALENDARIO, MES_CALENDARIO + 1, 1)) return DIAS_DEL_MES + 1;
    return hoy.getDate();
}

// Cuántos días faltan para un día de febrero (Math.round evita errores por el cambio de horario)
function diasHasta(dia) {
    const destino = new Date(ANIO_CALENDARIO, MES_CALENDARIO, dia);
    return Math.round((destino - inicioDelDia(fechaHoy())) / 86400000);
}

// "jueves 18 de febrero"
function fechaLarga(dia) {
    const fecha = new Date(ANIO_CALENDARIO, MES_CALENDARIO, dia);
    return `${DIAS_SEMANA[fecha.getDay()]} ${dia} de ${NOMBRE_MES}`;
}

// ============================================
// MATEMÁTICA DEL MOVIMIENTO (para que todo se sienta "vivo")
// ============================================

// Resorte: arranca en "de", pasa de largo "a" y vuelve oscilando hasta quedarse en "a".
// t va de 0 a 1. "k" = qué tan rápido se apaga el rebote, "v" = cuántas oscilaciones hace.
function resorte(de, a, t, k = 6, v = 1.2) {
    return a + (de - a) * Math.exp(-k * t) * Math.cos(2 * Math.PI * v * t);
}

// Deja el elemento en el estado del último cuadro y libera la animación (así no se acumulan)
function fijarFinal(elemento, animacion, ultimo) {
    Object.keys(ultimo).forEach((propiedad) => {
        if (propiedad !== "offset" && propiedad !== "easing") elemento.style[propiedad] = ultimo[propiedad];
    });
    animacion.cancel();
}

// Anima un elemento durante "ms" milisegundos con una función:
// "fn(t)" devuelve las propiedades del momento t (0 a 1), por ejemplo { transform: "scale(1.2)", opacity: 0.5 }.
// Se calcula un cuadro cada ~16ms para que el movimiento sea suave (resortes, rebotes).
function animar(elemento, ms, fn) {
    if (!elemento) return Promise.resolve();
    const pasos = Math.max(12, Math.round(ms / 16));
    const cuadros = [];
    for (let i = 0; i <= pasos; i++) {
        const t = i / pasos;
        cuadros.push({ ...fn(t), offset: t });
    }
    const animacion = elemento.animate(cuadros, { duration: ms, easing: "linear", fill: "forwards" });
    return animacion.finished.then(() => fijarFinal(elemento, animacion, cuadros[cuadros.length - 1]));
}

// Anima un elemento con cuadros clave escritos a mano y lo deja en el último estado
function animarCuadros(elemento, cuadros, ms, easing = "ease-out") {
    if (!elemento) return Promise.resolve();
    const animacion = elemento.animate(cuadros, { duration: ms, easing, fill: "forwards" });
    return animacion.finished.then(() => fijarFinal(elemento, animacion, cuadros[cuadros.length - 1]));
}

// "Pop" con rebote: el elemento se agranda y vuelve (contadores, días, casilleros)
function pop(elemento, escala = 1.3, ms = 450) {
    if (!elemento || MOVIMIENTO_REDUCIDO) return;
    elemento.animate(
        [{ transform: "scale(1)" }, { transform: `scale(${escala})`, offset: 0.35 }, { transform: "scale(.95)", offset: 0.7 }, { transform: "scale(1)" }],
        { duration: ms, easing: "ease-out" }
    );
}

// Sacudida horizontal corta (al tocar un día bloqueado)
function sacudir(elemento, fuerza = 8, ms = 420) {
    if (!elemento || MOVIMIENTO_REDUCIDO) return;
    elemento.animate(
        [
            { transform: "translateX(0)" },
            { transform: `translateX(${-fuerza}px)` },
            { transform: `translateX(${fuerza * 0.85}px)` },
            { transform: `translateX(${-fuerza * 0.5}px)` },
            { transform: `translateX(${fuerza * 0.25}px)` },
            { transform: "translateX(0)" }
        ],
        { duration: ms, easing: "ease-out" }
    );
}

// Temblor largo (contraseña incorrecta): tiembla rápido y se va calmando
function temblarLargo(elemento, ms = 1600, fuerza = 9) {
    if (!elemento || MOVIMIENTO_REDUCIDO) return;
    const vueltas = Math.round(ms / 55);
    const cuadros = [];
    for (let i = 0; i <= vueltas; i++) {
        const calma = 1 - i / vueltas;                        // Cada vez tiembla menos
        const lado = i % 2 === 0 ? 1 : -1;
        const x = i === vueltas ? 0 : lado * fuerza * calma;
        const giro = i === vueltas ? 0 : lado * 1.2 * calma;
        cuadros.push({ transform: `translateX(${x.toFixed(2)}px) rotate(${giro.toFixed(2)}deg)` });
    }
    elemento.animate(cuadros, { duration: ms, easing: "linear" });
}

// ============================================
// PARTÍCULAS (chispas de 4 puntas, puntos, confeti, humo y "+1"), como en Duolingo
// Viven en la capa #particulas, con posición fija sobre la pantalla
// ============================================

// Crea una partícula en la capa de partículas.
// Si ya hay MAX_PARTICULAS en pantalla, no crea más (devuelve null): así nunca se traba
function crearParticula(clase, color) {
    const capa = $("particulas");
    if (capa.childElementCount >= MAX_PARTICULAS) return null;
    const el = document.createElement("span");
    el.className = `particula ${clase}`;
    el.style.background = color;
    capa.appendChild(el);
    return el;
}

// RENDIMIENTO: borra un grupo de partículas de UNA sola vez, cuando terminó la última
function borrarAlTerminar(elementos, animaciones) {
    if (elementos.length === 0) return;
    Promise.allSettled(animaciones.map((a) => a.finished)).then(() => elementos.forEach((el) => el.remove()));
}

// Chispas que salen desde un rectángulo de la pantalla hacia afuera
function chispasDesde(rect, colores, cantidad = 10) {
    if (MOVIMIENTO_REDUCIDO || !rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const elementos = [];
    const animaciones = [];
    for (let i = 0; i < cantidad; i++) {
        const esChispa = Math.random() < 0.6;
        const el = crearParticula(esChispa ? "chispa" : "punto", alAzar(colores));
        if (!el) break; // Se llegó al tope de partículas
        const tamano = esChispa ? 14 : 8;
        // Arranca en algún punto del rectángulo y sale en dirección opuesta al centro
        const x0 = rect.left + Math.random() * rect.width;
        const y0 = rect.top + Math.random() * rect.height;
        let ang = Math.atan2(y0 - cy, x0 - cx) + (Math.random() - 0.5) * 0.9;
        if (rect.width < 2) ang = Math.random() * Math.PI * 2;
        const dist = 40 + Math.random() * 80;
        const x1 = x0 + Math.cos(ang) * dist;
        const y1 = y0 + Math.sin(ang) * dist;
        const giro = (Math.random() < 0.5 ? -1 : 1) * (90 + Math.random() * 180);
        const escala = 0.6 + Math.random() * 0.8;
        const medio = tamano / 2;
        elementos.push(el);
        animaciones.push(el.animate(
            [
                { transform: `translate(${x0 - medio}px, ${y0 - medio}px) scale(0) rotate(0deg)`, opacity: 1 },
                { transform: `translate(${x1 - medio}px, ${y1 - medio}px) scale(${escala}) rotate(${giro / 2}deg)`, opacity: 1, offset: 0.5 },
                { transform: `translate(${x1 - medio}px, ${y1 + 18 - medio}px) scale(0) rotate(${giro}deg)`, opacity: 0 }
            ],
            { duration: unoDe(700, 850, 1000), delay: unoDe(0, 60), easing: "cubic-bezier(.22, 1, .36, 1)", fill: "forwards" }
        ));
    }
    borrarAlTerminar(elementos, animaciones);
}

// Confeti de colores que explota hacia arriba desde el centro y cae girando
function confeti(cantidad = 40) {
    if (MOVIMIENTO_REDUCIDO) return;
    const colores = ["--color-success", "--color-info", "--color-warning", "--color-error", "--confeti-morado", "--globo-rosa"].map(leerVariable);
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    const elementos = [];
    const animaciones = [];
    for (let i = 0; i < cantidad; i++) {
        const el = crearParticula(Math.random() < 0.75 ? "confeti" : "chispa", alAzar(colores));
        if (!el) break; // Se llegó al tope de partículas
        elementos.push(el);
        const x0 = ancho / 2 + (Math.random() - 0.5) * 60;
        const y0 = alto * 0.5;
        const xMax = x0 + (Math.random() - 0.5) * ancho * 1.1;
        const yMax = y0 - (alto * 0.3 + Math.random() * alto * 0.3);
        const xFin = xMax + (Math.random() - 0.5) * 120;
        const giro = (Math.random() - 0.5) * 1440;
        animaciones.push(el.animate(
            [
                { transform: `translate(${x0}px, ${y0}px) rotate(0deg) scale(.4)`, opacity: 1 },
                { transform: `translate(${xMax}px, ${yMax}px) rotate(${giro / 3}deg) scale(1)`, opacity: 1, offset: 0.35, easing: "ease-in" },
                { transform: `translate(${xFin}px, ${alto + 40}px) rotate(${giro}deg) scale(1)`, opacity: 0.9 }
            ],
            { duration: 2400 + Math.random() * 1400, delay: Math.random() * 200, easing: "cubic-bezier(.15, .7, .35, 1)", fill: "forwards" }
        ));
    }
    borrarAlTerminar(elementos, animaciones);
}

// "+1" verde que sube desde un elemento (el contador de regalos abiertos)
function masUno(elemento) {
    if (MOVIMIENTO_REDUCIDO || !elemento) return;
    const r = elemento.getBoundingClientRect();
    const el = document.createElement("span");
    el.className = "flotante";
    el.textContent = "+1";
    $("particulas").appendChild(el);
    el.animate(
        [
            { transform: `translate(${r.right - 10}px, ${r.top}px) scale(.4)`, opacity: 0 },
            { transform: `translate(${r.right - 4}px, ${r.top - 16}px) scale(1.25)`, opacity: 1, offset: 0.3 },
            { transform: `translate(${r.right + 2}px, ${r.top - 46}px) scale(1)`, opacity: 0 }
        ],
        { duration: 900, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "forwards" }
    ).finished.then(() => el.remove());
}

// Humito que sube al apagar una vela
function humoDesde(rect) {
    if (MOVIMIENTO_REDUCIDO || !rect) return;
    const color = leerVariable("--humo");
    const elementos = [];
    const animaciones = [];
    for (let i = 0; i < 3; i++) {
        const el = crearParticula("humo", color);
        if (!el) break;
        const x = rect.left + rect.width / 2 - 7;
        const y = rect.top + rect.height * 0.3 - 7;
        const dx = (Math.random() - 0.5) * 26;
        elementos.push(el);
        animaciones.push(el.animate(
            [
                { transform: `translate(${x}px, ${y}px) scale(.4)`, opacity: 0.9 },
                { transform: `translate(${x + dx}px, ${y - 60 - i * 16}px) scale(1.8)`, opacity: 0 }
            ],
            { duration: unoDe(1100, 1300), delay: i * 120, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "both" }
        ));
    }
    borrarAlTerminar(elementos, animaciones);
}

// Globos que suben despacio desde abajo, meciéndose de un lado a otro (cumpleaños).
// RENDIMIENTO: solo se mueven con transform y se borran todos juntos cuando salió el último
function soltarGlobos(cantidad = 7) {
    const capa = $("globos");
    if (MOVIMIENTO_REDUCIDO || !capa) return;
    const ancho = capa.clientWidth || window.innerWidth;
    const alto = capa.clientHeight || window.innerHeight;
    const elementos = [];
    const recorridos = [];
    const fragmento = document.createDocumentFragment();

    for (let i = 0; i < cantidad; i++) {
        const globo = document.createElement("span");
        globo.className = `globo globo--${(i % 6) + 1}`;
        const hilo = document.createElement("span");
        hilo.className = "globo-hilo";
        globo.appendChild(hilo);

        const tamano = unoDe(40, 46, 52);
        globo.style.width = `${tamano}px`;
        globo.style.height = `${Math.round(tamano * 1.2)}px`;

        // Repartidos a lo ancho, con un poco de azar; suben desde abajo hasta salir por arriba (con el hilo)
        const x = ((i + 0.5) / cantidad) * ancho - tamano / 2 + (Math.random() - 0.5) * 30;
        const vaiven = 12 + Math.random() * 14;
        const fase = Math.random() * Math.PI * 2;
        const recorrido = alto + tamano * 1.2 + 120;
        const cuadros = [];
        const pasos = 16;
        for (let p = 0; p <= pasos; p++) {
            const t = p / pasos;
            const y = alto + 20 - t * recorrido;
            const dx = Math.sin(fase + t * Math.PI * 3) * vaiven;
            const giro = Math.sin(fase + t * Math.PI * 3 + 0.8) * 6;
            cuadros.push({ transform: `translate(${(x + dx).toFixed(1)}px, ${y.toFixed(1)}px) rotate(${giro.toFixed(1)}deg)`, offset: t });
        }
        fragmento.appendChild(globo);
        elementos.push(globo);
        recorridos.push(cuadros);
    }

    capa.appendChild(fragmento); // Se agregan todos de una vez
    const animaciones = elementos.map((globo, i) => globo.animate(recorridos[i], {
        duration: unoDe(6500, 7500, 8500),
        delay: i * 170,
        easing: "linear",
        fill: "both"
    }));
    borrarAlTerminar(elementos, animaciones);
}

// Rayos, destellos y flash que salen del centro del contenedor (copiado del proyecto anterior).
// RENDIMIENTO: todas las piezas se agregan juntas y se borran juntas cuando terminó la última
function estallar(contenedor) {
    if (!contenedor || MOVIMIENTO_REDUCIDO) return;
    const piezas = [];
    const crearPieza = (clase) => {
        const pieza = document.createElement("span");
        pieza.className = clase;
        piezas.push(pieza);
        return pieza;
    };

    crearPieza("flash");                                  // Flash blanco que se expande y se apaga
    for (let i = 0; i < 10; i++) crearPieza("rayo");      // 10 rayos que se estiran hacia afuera
    for (let i = 0; i < 12; i++) crearPieza("destello");  // 12 destellos que salen para todos lados

    const fragmento = document.createDocumentFragment();
    piezas.forEach((pieza) => fragmento.appendChild(pieza));
    contenedor.appendChild(fragmento);

    const curva = "cubic-bezier(.22, 1, .36, 1)";
    const animaciones = piezas.map((pieza, i) => {
        if (i === 0) {
            return pieza.animate(
                [
                    { transform: "scale(.2)", opacity: 0.95 },
                    { transform: "scale(1.6)", opacity: 0.6, offset: 0.4 },
                    { transform: "scale(3)", opacity: 0 }
                ],
                { duration: 650, easing: curva, fill: "forwards" }
            );
        }
        if (pieza.className === "rayo") {
            const angulo = 36 * (i - 1) + (Math.random() * 8 - 4);
            return pieza.animate(
                [
                    { transform: `rotate(${angulo}deg) scaleY(0)`, opacity: 1 },
                    { transform: `rotate(${angulo}deg) scaleY(1.15)`, opacity: 0.9, offset: 0.45 },
                    { transform: `rotate(${angulo}deg) scaleY(1.25)`, opacity: 0 }
                ],
                { duration: 800, delay: unoDe(0, 40, 80), easing: curva, fill: "forwards" }
            );
        }
        const angulo = Math.random() * Math.PI * 2;
        const distancia = Math.random() * 150 + 80;
        return pieza.animate(
            [
                { transform: "translate(0px, 0px) scale(.4)", opacity: 1 },
                { transform: `translate(${Math.cos(angulo) * distancia}px, ${Math.sin(angulo) * distancia}px) scale(1)`, opacity: 0.9, offset: 0.6 },
                { transform: `translate(${Math.cos(angulo) * distancia * 1.1}px, ${Math.sin(angulo) * distancia * 1.1}px) scale(.2)`, opacity: 0 }
            ],
            { duration: unoDe(1000, 1150), delay: unoDe(0, 60, 120), easing: curva, fill: "forwards" }
        );
    });
    borrarAlTerminar(piezas, animaciones);
}

// ============================================
// DIBUJOS: CAJA DE REGALO Y TORTA (estilo Duolingo: formas gordas, labio oscuro abajo y brillo blanco)
// Los colores salen del CSS (clases), así la caja del cumpleaños es la misma pero dorada
// ============================================

// Cuerpo de la caja (dibujo de 200 x 200, la tapa va en otra capa con las mismas medidas)
function svgCuerpoCaja() {
    return `
        <svg viewBox="0 0 200 200" aria-hidden="true">
            <!-- Labio 3D: la misma forma, más oscura y un poco más abajo (con la cinta también oscura) -->
            <rect class="caja-sombra" x="32" y="104" width="136" height="88" rx="14"/>
            <rect class="cinta-sombra" x="88" y="104" width="24" height="88"/>
            <!-- Cuerpo -->
            <rect class="caja-base" x="32" y="96" width="136" height="88" rx="14"/>
            <!-- Costado derecho un poco más oscuro (volumen) -->
            <rect class="caja-lado" x="142" y="100" width="20" height="80" rx="9"/>
            <!-- Cinta vertical -->
            <rect class="cinta-base" x="88" y="96" width="24" height="88"/>
            <rect class="cinta-sombra" x="104" y="96" width="8" height="88"/>
            <!-- Brillos blancos (arriba a la izquierda, como en los íconos de Duolingo) -->
            <rect class="caja-brillo" x="44" y="112" width="8" height="30" rx="4"/>
            <circle class="caja-brillo" cx="48" cy="154" r="4"/>
        </svg>`;
}

// Tapa con el moño (capa aparte: sale volando al abrirse)
function svgTapaCaja() {
    return `
        <svg viewBox="0 0 200 200" aria-hidden="true">
            <!-- Moño: sombra de los lazos -->
            <g class="cinta-sombra" transform="translate(0 4)">
                <ellipse cx="74" cy="52" rx="28" ry="16" transform="rotate(-22 74 52)"/>
                <ellipse cx="126" cy="52" rx="28" ry="16" transform="rotate(22 126 52)"/>
            </g>
            <!-- Moño: lazos y sus agujeritos -->
            <ellipse class="cinta-base" cx="74" cy="52" rx="28" ry="16" transform="rotate(-22 74 52)"/>
            <ellipse class="cinta-base" cx="126" cy="52" rx="28" ry="16" transform="rotate(22 126 52)"/>
            <ellipse class="cinta-sombra" cx="79" cy="54" rx="12" ry="6" transform="rotate(-22 79 54)"/>
            <ellipse class="cinta-sombra" cx="121" cy="54" rx="12" ry="6" transform="rotate(22 121 54)"/>
            <!-- Labio 3D de la tapa (también hace de sombra sobre la caja) -->
            <rect class="caja-sombra" x="22" y="72" width="156" height="34" rx="12"/>
            <rect class="cinta-sombra" x="86" y="72" width="28" height="34"/>
            <!-- Tapa -->
            <rect class="caja-base" x="22" y="66" width="156" height="34" rx="12"/>
            <rect class="cinta-base" x="86" y="66" width="28" height="34"/>
            <rect class="cinta-sombra" x="106" y="66" width="8" height="34"/>
            <!-- Nudo del moño -->
            <rect class="cinta-base" x="86" y="42" width="28" height="26" rx="10"/>
            <!-- Brillos -->
            <rect class="caja-brillo" x="32" y="72" width="34" height="6" rx="3"/>
            <rect class="caja-brillo" x="92" y="48" width="8" height="5" rx="2.5"/>
        </svg>`;
}

// Torta de dos pisos con crema que chorrea, granas y 3 velas (las llamas son capas HTML aparte,
// así pueden titilar y apagarse moviéndose solo con transform)
function svgTorta() {
    const velas = VELAS_X.map((x) => `
            <rect class="vela" x="${x - 4}" y="46" width="8" height="28" rx="3"/>
            <rect class="vela-raya" x="${x - 4}" y="52" width="8" height="4"/>
            <rect class="vela-raya" x="${x - 4}" y="62" width="8" height="4"/>
            <rect class="vela-mecha" x="${x - 1}" y="39" width="2" height="8" rx="1"/>`).join("");
    return `
        <svg viewBox="0 0 200 200" aria-hidden="true">
            <!-- Plato -->
            <ellipse class="torta-plato-sombra" cx="100" cy="184" rx="88" ry="13"/>
            <ellipse class="torta-plato" cx="100" cy="179" rx="88" ry="13"/>
            <!-- Piso de abajo: labio, bizcochuelo y crema que chorrea -->
            <rect class="torta-masa-sombra" x="26" y="124" width="148" height="54" rx="14"/>
            <rect class="torta-masa" x="26" y="118" width="148" height="54" rx="14"/>
            <rect class="torta-crema" x="26" y="118" width="148" height="20" rx="10"/>
            <rect class="torta-crema" x="44" y="128" width="14" height="24" rx="7"/>
            <rect class="torta-crema" x="80" y="128" width="14" height="17" rx="7"/>
            <rect class="torta-crema" x="116" y="128" width="14" height="27" rx="7"/>
            <rect class="torta-crema" x="148" y="128" width="12" height="15" rx="6"/>
            <!-- Granas de colores -->
            <rect class="grana--1" x="40" y="160" width="10" height="4" rx="2" transform="rotate(-25 45 162)"/>
            <rect class="grana--2" x="66" y="154" width="10" height="4" rx="2" transform="rotate(30 71 156)"/>
            <rect class="grana--3" x="98" y="160" width="10" height="4" rx="2" transform="rotate(-10 103 162)"/>
            <rect class="grana--4" x="134" y="160" width="10" height="4" rx="2" transform="rotate(40 139 162)"/>
            <rect class="grana--2" x="152" y="152" width="10" height="4" rx="2" transform="rotate(-35 157 154)"/>
            <!-- Piso de arriba -->
            <rect class="torta-masa-sombra" x="54" y="78" width="92" height="44" rx="12"/>
            <rect class="torta-masa" x="54" y="72" width="92" height="44" rx="12"/>
            <rect class="torta-crema" x="54" y="72" width="92" height="17" rx="8.5"/>
            <rect class="torta-crema" x="68" y="80" width="11" height="19" rx="5.5"/>
            <rect class="torta-crema" x="98" y="80" width="11" height="13" rx="5.5"/>
            <rect class="torta-crema" x="126" y="80" width="11" height="21" rx="5.5"/>
            <!-- Velas -->
            ${velas}
            <!-- Brillos blancos -->
            <rect class="torta-brillo" x="62" y="94" width="6" height="14" rx="3"/>
            <rect class="torta-brillo" x="34" y="142" width="7" height="20" rx="3.5"/>
            <rect class="torta-brillo" x="34" y="122" width="24" height="5" rx="2.5"/>
            <ellipse class="torta-brillo" cx="58" cy="178" rx="14" ry="3"/>
        </svg>`;
}

// Partes del sobre de la carta, de atrás hacia adelante (los colores y formas están en style.css):
// el fondo de adentro, la carta doblada, el bolsillo de adelante, la solapa de arriba y el lacre con corazón.
// La carta queda entre el fondo y el bolsillo: así, al subir, parece que sale de adentro del sobre
function partesSobre() {
    return `
        <span class="sobre-atras"></span>
        <span class="sobre-carta"></span>
        <span class="sobre-frente"></span>
        <span class="sobre-solapa"></span>
        <span class="sobre-lacre"><span class="material-symbols-rounded">favorite</span></span>`;
}

// Arma las capas de la caja de regalo, la torta (con una llama sobre cada vela) y el sobre grande de la carta
function dibujarPiezas() {
    const cuerpo = $("caja-regalo-cuerpo");
    const tapa = $("caja-regalo-tapa");
    const torta = $("torta");
    const sobreGrande = $("carta-sobre");
    if (cuerpo) cuerpo.innerHTML = svgCuerpoCaja();
    if (tapa) tapa.innerHTML = svgTapaCaja();
    if (sobreGrande) sobreGrande.innerHTML = partesSobre();
    if (torta) {
        torta.innerHTML = svgTorta();
        // Cada llama mide 18 x 26 en el dibujo de 200 x 200 y apoya justo sobre la mecha
        VELAS_X.forEach((x) => {
            const llama = document.createElement("span");
            llama.className = "llama";
            llama.style.left = `${((x - 9) / 200) * 100}%`;
            llama.style.top = `${(15 / 200) * 100}%`;
            torta.appendChild(llama);
        });
    }
}

// ============================================
// PANTALLAS: BIENVENIDA → CONTRASEÑA → CALENDARIO
// ============================================

// Si ya puso la contraseña alguna vez, va directo al calendario (sin bienvenida ni contraseña)
function iniciarPantallas() {
    if (leerAlmacen(CLAVE_ACCESO) === "1") {
        const velo = $("bienvenida");
        if (velo) velo.hidden = true;
        document.body.classList.remove("bienvenida");
        mostrarCalendario();
        return;
    }
    configurarBienvenida();
}

// VENTANA DE BIENVENIDA (igual que el proyecto anterior)
// Mientras está abierta, el CSS frena la aparición de la página y acá se pausa el cielo.
// Al tocar "Continuar" la ventana se va y arranca la aparición de la contraseña
function configurarBienvenida() {
    const velo = $("bienvenida");
    const boton = $("boton-bienvenida");
    if (!velo || !boton) { document.body.classList.remove("bienvenida"); return; }
    controlCielo.pausar();
    boton.addEventListener("click", async () => {
        boton.disabled = true;               // Evita doble toque
        if (!MOVIMIENTO_REDUCIDO) {
            velo.classList.add("cerrando");  // Animación de salida de la ventana
            await esperar(300);
        }
        velo.hidden = true;
        document.body.classList.remove("bienvenida"); // Arrancan cielo, luna, caja y contraseña
        controlCielo.reanudar();
    }, { once: true });
}

// Cambia a la pantalla del calendario (los días entran en cascada con su animación CSS)
function mostrarCalendario() {
    $("acceso").hidden = true;
    $("calendario").hidden = false;
    actualizarCalendario(false);
}

// ============================================
// 1) CONTRASEÑA: UN CASILLERO POR DÍGITO (como en el proyecto anterior)
// Al escribir un dígito salta solo al siguiente casillero. Borrar en un casillero vacío vuelve
// al anterior. Se puede pegar el número entero.
// ============================================

function generarClave() {
    const contenedor = $("claves");
    if (!contenedor) return;
    const cantidad = CLAVE_CORRECTA.length;

    const grupo = document.createElement("div");
    grupo.className = "clave";

    const etiqueta = document.createElement("label");
    etiqueta.className = "clave-etiqueta";
    etiqueta.htmlFor = "clave-0";
    etiqueta.textContent = ETIQUETA_CLAVE;

    const fila = document.createElement("div");
    fila.className = "clave-digitos";
    fila.id = "fila-clave";
    fila.setAttribute("role", "group");
    fila.setAttribute("aria-label", ETIQUETA_CLAVE);

    for (let d = 0; d < cantidad; d++) {
        const digito = document.createElement("input");
        digito.className = "digito";
        digito.id = `clave-${d}`;
        digito.type = "text";
        digito.inputMode = "numeric";       // Teclado numérico en el celular
        digito.autocomplete = "off";
        digito.setAttribute("aria-label", `Dígito ${d + 1} de ${cantidad}`);
        fila.appendChild(digito);
    }

    grupo.append(etiqueta, fila);
    contenedor.appendChild(grupo);

    // Un solo "escuchador" para todos los casilleros
    contenedor.addEventListener("input", alEscribirDigito);
    contenedor.addEventListener("keydown", alTeclaDigito);
    contenedor.addEventListener("paste", alPegarDigitos);
    contenedor.addEventListener("focusin", (evento) => {
        if (!evento.target.classList.contains("digito")) return;
        const casillero = evento.target;
        // Al entrar, se selecciona: escribir reemplaza el dígito (solo si sigue teniendo el foco)
        setTimeout(() => {
            if (document.activeElement === casillero) casillero.select();
        }, 0);
    });

    const boton = $("boton-acceso");
    if (boton) boton.addEventListener("click", verificar);
}

function todosLosDigitos() {
    return Array.from(document.querySelectorAll(".digito"));
}

// Saca el verde/rojo cuando se vuelve a escribir
function limpiarEstadoClave() {
    todosLosDigitos().forEach((d) => d.classList.remove("correcta", "incorrecta"));
}

// Marca un casillero como lleno (o no) y le da un saltito al escribir
function actualizarCasillero(casillero) {
    const lleno = casillero.value !== "";
    casillero.classList.toggle("lleno", lleno);
    if (!lleno || MOVIMIENTO_REDUCIDO) return;
    casillero.animate(
        [{ transform: "translateY(-2px) scale(1)" }, { transform: "translateY(-2px) scale(1.12)" }, { transform: "translateY(-2px) scale(1)" }],
        { duration: 200, easing: "ease-out" }
    );
}

// Escribir en un casillero: deja solo un dígito y pasa al siguiente
function alEscribirDigito(evento) {
    const casillero = evento.target;
    if (!casillero.classList.contains("digito")) return;

    const digitos = casillero.value.replace(/\D/g, "");
    // Pegado o autocompletado de varios dígitos: se reparten en los casilleros siguientes
    if (digitos.length > 2 || evento.inputType === "insertFromPaste") {
        repartirDigitos(casillero, digitos);
        return;
    }
    // Si ya tenía un dígito y se escribió otro, queda el nuevo (el que está justo antes del cursor)
    let nuevo = digitos;
    if (digitos.length === 2) {
        const posicion = Math.max(1, casillero.selectionStart || 2);
        nuevo = casillero.value.replace(/\D/g, "").charAt(posicion - 1) || digitos.charAt(1);
    }
    casillero.value = nuevo;
    limpiarEstadoClave();
    ocultarAnuncio();
    actualizarCasillero(casillero);

    if (nuevo !== "") {
        const todos = todosLosDigitos();
        const siguiente = todos[todos.indexOf(casillero) + 1];
        if (siguiente) siguiente.focus();
    }
}

// Teclas: borrar en un casillero vacío vuelve al anterior, flechas para moverse y Enter para verificar
function alTeclaDigito(evento) {
    const casillero = evento.target;
    if (!casillero.classList.contains("digito")) return;
    const todos = todosLosDigitos();
    const posicion = todos.indexOf(casillero);

    if (evento.key === "Backspace" && casillero.value === "" && posicion > 0) {
        evento.preventDefault();
        const anterior = todos[posicion - 1];
        anterior.value = "";
        actualizarCasillero(anterior);
        limpiarEstadoClave();
        anterior.focus();
    } else if (evento.key === "ArrowLeft" && posicion > 0) {
        evento.preventDefault();
        todos[posicion - 1].focus();
    } else if (evento.key === "ArrowRight" && posicion < todos.length - 1) {
        evento.preventDefault();
        todos[posicion + 1].focus();
    } else if (evento.key === "Enter") {
        evento.preventDefault();
        if (posicion < todos.length - 1 && casillero.value === "") todos[posicion + 1].focus();
        else verificar();
    }
}

// Pegar un número: se reparte en los casilleros desde el actual en adelante
function alPegarDigitos(evento) {
    const casillero = evento.target;
    if (!casillero.classList.contains("digito")) return;
    evento.preventDefault();
    const texto = (evento.clipboardData || window.clipboardData).getData("text") || "";
    repartirDigitos(casillero, texto.replace(/\D/g, ""));
}

function repartirDigitos(desde, digitos) {
    const todos = todosLosDigitos();
    let posicion = todos.indexOf(desde);
    if (digitos === "") {
        desde.value = "";
        actualizarCasillero(desde);
        return;
    }
    for (const caracter of digitos) {
        if (posicion >= todos.length) break;
        todos[posicion].value = caracter;
        actualizarCasillero(todos[posicion]);
        posicion++;
    }
    limpiarEstadoClave();
    ocultarAnuncio();
    todos[Math.min(posicion, todos.length - 1)].focus();
}

// Mensaje suave debajo de la contraseña
function mostrarAnuncio(texto) {
    const anuncio = $("anuncio");
    if (!anuncio) return;
    anuncio.textContent = texto;
    anuncio.classList.add("mostrar");
}

function ocultarAnuncio() {
    const anuncio = $("anuncio");
    if (anuncio) anuncio.classList.remove("mostrar");
}

// Revisa la contraseña: verde con chispas si está bien (y pasa al calendario), roja y temblando si no
function verificar() {
    const fila = $("fila-clave");
    const digitos = todosLosDigitos();
    const ingresado = digitos.map((d) => d.value).join("");
    const correcta = ingresado === CLAVE_CORRECTA;

    digitos.forEach((d) => {
        d.classList.remove("correcta", "incorrecta", "lleno");
        d.classList.add(correcta ? "correcta" : "incorrecta");
    });

    if (!correcta) {
        temblarLargo(fila, 1100, 7);
        mostrarAnuncio(ingresado.length < CLAVE_CORRECTA.length
            ? `Faltan dígitos: son ${CLAVE_CORRECTA.length} en total.`
            : "Esa no es. Probá de nuevo, con calma.");
        return;
    }

    // Correcta: queda guardada (no se vuelve a pedir) y se pasa al calendario
    guardarAlmacen(CLAVE_ACCESO, "1");
    ocultarAnuncio();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); // Cierra el teclado del celular
    pop(fila, 1.06, 420);
    chispasDesde(fila.getBoundingClientRect(), [leerVariable("--color-success"), leerVariable("--color-success-claro")], 12);
    $("boton-acceso").disabled = true;

    setTimeout(async () => {
        $("caja-acceso").classList.add("oculta");   // La caja de la contraseña se va
        await esperar(MOVIMIENTO_REDUCIDO ? 0 : 320);
        mostrarCalendario();
    }, MOVIMIENTO_REDUCIDO ? 0 : 550);
}

// ============================================
// 2) CALENDARIO
// ============================================

// Arma la grilla: un botón por día con su número y su ícono (el estado lo pone actualizarDias)
function generarDias() {
    const grilla = $("dias");
    if (!grilla) return;
    const fragmento = document.createDocumentFragment();

    // Lugares vacíos antes del día 1 (en 2027 no hay ninguno: febrero empieza un lunes)
    const vacios = (new Date(ANIO_CALENDARIO, MES_CALENDARIO, 1).getDay() + 6) % 7;
    for (let i = 0; i < vacios; i++) {
        const vacio = document.createElement("span");
        vacio.className = "dia-vacio";
        vacio.setAttribute("aria-hidden", "true");
        fragmento.appendChild(vacio);
    }

    for (let dia = 1; dia <= DIAS_DEL_MES; dia++) {
        const celda = document.createElement("button");
        celda.type = "button";
        celda.className = dia === DIA_CUMPLE ? "dia dia--cumple" : "dia";
        celda.dataset.dia = dia;
        celda.style.animationDelay = `${200 + (dia - 1) * 22}ms`; // Entran en cascada, de a uno

        const cara = document.createElement("span");
        cara.className = "dia-cara";
        const numero = document.createElement("span");
        numero.className = "dia-numero";
        numero.textContent = dia;
        const simbolo = icono(dia === DIA_CUMPLE ? "cake" : "lock");
        simbolo.classList.add("dia-icono");
        cara.append(numero, simbolo);
        celda.appendChild(cara);
        fragmento.appendChild(celda);
    }
    grilla.appendChild(fragmento);

    // Un solo "escuchador" para toda la grilla
    grilla.addEventListener("click", (evento) => {
        const celda = evento.target.closest(".dia");
        if (celda) tocarDia(Number(celda.dataset.dia), celda);
    });
}

function celdaDe(dia) {
    return document.querySelector(`#dias .dia[data-dia="${dia}"]`);
}

// Pone al día todo el calendario: frase de arriba, estado de cada día y barra de regalos abiertos.
// "animarCambios": los días que cambiaron de estado hacen un "pop" (por ejemplo, al pasar la medianoche)
function actualizarCalendario(animarCambios) {
    const hoy = diaActual();
    ultimoDiaMostrado = hoy;
    actualizarEstado(hoy);
    actualizarDias(hoy, animarCambios);
    actualizarProgreso();
}

// Frase debajo del título según la fecha
function actualizarEstado(hoy) {
    const estado = $("calendario-estado");
    if (!estado) return;
    if (hoy === 0) {
        const faltan = diasHasta(1);
        estado.textContent = faltan === 1 ? "Mañana se abre el primer regalo" : `Faltan ${faltan} días para el primer regalo`;
    } else if (hoy > DIAS_DEL_MES) {
        estado.textContent = "Febrero terminó: tus regalos quedan acá para volver a verlos";
    } else if (!abiertos.has(hoy)) {
        estado.textContent = `Hoy es ${fechaLarga(hoy)}: tu regalo te espera`;
    } else {
        estado.textContent = `Hoy es ${fechaLarga(hoy)}`;
    }
}

// Estado de cada día: bloqueado (todavía no llegó), disponible (llegó y no se abrió) o abierto
function actualizarDias(hoy, animarCambios) {
    document.querySelectorAll("#dias .dia").forEach((celda) => {
        const dia = Number(celda.dataset.dia);
        const estado = abiertos.has(dia) ? "abierto" : dia <= hoy ? "disponible" : "bloqueado";
        const esHoy = dia === hoy;
        // (v1.8) También cuenta si la carta sigue sin leer. ARREGLO: antes solo se miraba el estado y el "hoy",
        // así que en un día que ya estaba abierto (de otra vez) y se leía su carta, nada cambiaba, el día no se
        // volvía a pintar y el sobrecito rojo seguía ahí hasta recargar la página
        const sinLeer = cartaSinLeer(dia, estado);
        if (celda.dataset.estado === estado && (celda.dataset.hoy === "1") === esHoy && (celda.dataset.sinLeer === "1") === sinLeer) return; // Sin cambios

        pintarDia(celda, estado, esHoy, sinLeer);
        if (animarCambios) pop(celda.querySelector(".dia-cara"), 1.12, 380);
    });
}

// (v1.8) Carta sin leer: el día ya se abrió, tiene carta y todavía no se rompió el sello de su sobre
function cartaSinLeer(dia, estado) {
    return estado === "abierto" && !!regaloDe(dia).carta && !cartasAbiertas.has(dia);
}

// Pinta un día con su estado: color, ícono y lo que leen los lectores de pantalla
function pintarDia(celda, estado, esHoy, sinLeer) {
    const dia = Number(celda.dataset.dia);
    celda.dataset.estado = estado;
    celda.dataset.hoy = esHoy ? "1" : "0";
    celda.dataset.sinLeer = sinLeer ? "1" : "0";   // (v1.8) Así actualizarDias nota cuando se lee la carta
    celda.classList.remove("dia--bloqueado", "dia--disponible", "dia--abierto");
    celda.classList.add(`dia--${estado}`);
    celda.classList.toggle("dia--hoy", esHoy);

    // Ícono: torta el 18; si no, candado, regalo o tilde
    const nombreIcono = dia === DIA_CUMPLE ? "cake" : { bloqueado: "lock", disponible: "redeem", abierto: "check" }[estado];
    celda.querySelector(".dia-icono").textContent = nombreIcono;

    // Carta sin leer → sobrecito rojo en la esquina (desaparece cuando se lee, al volver al calendario)
    let marca = celda.querySelector(".dia-carta");
    if (sinLeer && !marca) {
        marca = icono("mail");
        marca.classList.add("dia-carta");
        celda.querySelector(".dia-cara").appendChild(marca);
    } else if (!sinLeer && marca) {
        marca.remove();
    }

    const textoEstado = { bloqueado: "todavía no se puede abrir", disponible: "regalo para abrir", abierto: "regalo abierto" }[estado];
    celda.setAttribute("aria-label", `${capitalizar(fechaLarga(dia))}${esHoy ? " (hoy)" : ""}: ${textoEstado}${sinLeer ? ", con una carta sin leer" : ""}`);
    celda.setAttribute("aria-disabled", String(estado === "bloqueado"));
}

// Contador y barra de regalos abiertos
function actualizarProgreso() {
    const total = DIAS_DEL_MES;
    const cantidad = abiertos.size;
    $("progreso-contador").textContent = `${dosCifras(cantidad)} / ${dosCifras(total)}`;
    // RENDIMIENTO: la barra no cambia de ancho, se desliza desde la izquierda (la pista la recorta)
    $("progreso-barra").style.transform = `translateX(${((cantidad / total) * 100 - 100).toFixed(2)}%)`;
}

// Tocar un día: si ya llegó, se abre el regalo; si no, tiembla y avisa cuándo se abre
// (se sacó el giro del cuadradito al desbloquear: el usuario prefirió que se abra directo)
function tocarDia(dia, celda) {
    if (estadoRegalo.abierto) return;
    if (dia > diaActual()) {
        avisarBloqueado(dia, celda);
        return;
    }
    ocultarAviso();
    abrirRegalo(dia);
}

function avisarBloqueado(dia, celda) {
    sacudir(celda.querySelector(".dia-cara"), 5, 380);
    const faltan = diasHasta(dia);
    const cuando = faltan === 1 ? "mañana" : `en ${faltan} días`;
    mostrarAviso(`Este regalo se abre ${cuando}, el ${fechaLarga(dia)}`);
}

// Aviso flotante abajo de la pantalla (se va solo)
let temporizadorAviso = 0;
function mostrarAviso(texto, nombreIcono = "lock") {
    const aviso = $("aviso");
    if (!aviso) return;
    aviso.textContent = "";
    aviso.append(icono(nombreIcono), " ", texto);
    aviso.classList.add("mostrar");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(ocultarAviso, 2800);
}

function ocultarAviso() {
    const aviso = $("aviso");
    if (aviso) aviso.classList.remove("mostrar");
}

// Un regalo nuevo se cerró: el día se pone verde con un "pop", chispas verdes y "+1" en el contador
function celebrarCelda(celda) {
    if (!celda || MOVIMIENTO_REDUCIDO) return;
    const cara = celda.querySelector(".dia-cara");
    const verdes = [leerVariable("--color-success"), leerVariable("--color-success-claro"), leerVariable("--color-blanco")];
    pop(cara, 1.2, 500);
    chispasDesde(cara.getBoundingClientRect(), verdes, 8);
    const contador = $("progreso-contador");
    masUno(contador);
    pop(contador, 1.35, 480);
}

// Si la página queda abierta y pasa la medianoche, el día nuevo se habilita solo
// (revisa cada minuto y cada vez que se vuelve a la pestaña)
function vigilarCambioDeDia() {
    const revisar = () => {
        if ($("calendario").hidden) return;
        if (diaActual() !== ultimoDiaMostrado) actualizarCalendario(true);
    };
    setInterval(revisar, 60000);
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) revisar();
    });
}

// ============================================
// 3) REGALO DEL DÍA
// ============================================

function configurarRegalo() {
    const boton = $("boton-regalo");
    if (boton) boton.addEventListener("click", accionBotonRegalo);
    document.addEventListener("keydown", (evento) => {
        // Escape: cierra lo que esté más arriba: primero la foto ampliada, después la carta y si no, el regalo
        if (evento.key === "Escape") {
            if (estadoAmpliada.abierta) cerrarFoto();
            else if (estadoCarta.abierta) cerrarCarta();
            else if (estadoRegalo.fase === "cerrar") cerrarRegalo();
            return;
        }
        // Flechas del teclado: pasan de foto en el carrusel (en la compu), apenas terminó de aparecer
        if ((evento.key === "ArrowLeft" || evento.key === "ArrowRight") && puedeTocarCarrusel()
            && $("carrusel").classList.contains("visible")) {
            evento.preventDefault();
            moverCarrusel(evento.key === "ArrowLeft" ? -1 : 1);
        }
    });
}

function tituloDe(dia) {
    return `¡Regalo del día ${dia}!`;
}

// Regalo de un día (si falta, uno vacío: así nada se rompe)
function regaloDe(dia) {
    return REGALOS[dia - 1] || { texto: "", carta: null, fotos: [] };
}

// true si el día tiene carta o fotos (si no, sale la sorpresa de reserva)
function tieneContenido(regalo) {
    return Boolean(regalo && (regalo.carta || (regalo.fotos && regalo.fotos.length)));
}

// Texto debajo del título: el que se escribió en REGALOS o, si está vacío, una ayuda según lo que haya
function textoDe(dia) {
    const regalo = regaloDe(dia);
    if (regalo.texto) return regalo.texto;
    const fotos = (regalo.fotos || []).length;
    // Si la carta ya se leyó, la invitación es a "volver a leer"
    // (v1.8) Una carta sin leer se abre rompiendo el sello: la ayuda dice que hay que tocar el sello
    const comoAbrir = cartasAbiertas.has(dia) ? "Tocá el sobre para volver a leer tu carta" : "Tocá el sello para abrir tu carta";
    if (regalo.carta && fotos) return `${comoAbrir} y deslizá para ver las fotos`;
    if (regalo.carta) return comoAbrir;
    // Tocar la foto la amplía y tocar el marco la da vuelta (antes la foto entera la daba vuelta)
    if (fotos > 1) return "Deslizá para ver las fotos y tocá el marco para darlas vuelta";
    if (fotos === 1) return "Tocá la foto para verla en grande o el marco para darla vuelta";
    return TEXTO_SORPRESA;
}

// Abre la ventana del regalo. La primera vez: animación completa (o la del cumpleaños).
// Si ya se había abierto: muestra la sorpresa directamente
async function abrirRegalo(dia) {
    if (estadoRegalo.abierto) return;
    const cumple = dia === DIA_CUMPLE;
    Object.assign(estadoRegalo, { abierto: true, ocupado: true, dia, nuevo: !abiertos.has(dia), fase: "" });

    prepararRegalo(dia, cumple);
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    const regalo = $("regalo");
    regalo.classList.add("visible");
    regalo.setAttribute("aria-hidden", "false");
    $("pagina").inert = true;   // Lo de atrás no se puede tocar ni enfocar mientras está el regalo
    // Desde acá hay un velo oscuro encima del cielo: las estrellas se congelan (detrás del velo no se nota)
    controlCielo.pausar();

    try {
        if (!estadoRegalo.nuevo || MOVIMIENTO_REDUCIDO) await mostrarRegaloDirecto(dia, cumple);
        else if (cumple) await secuenciaCumple(dia);
        else await secuenciaRegalo(dia);
    } catch (error) {
        // Si alguna animación falla, igual se muestra el regalo
        console.error("[Regalo]", error);
        prepararRegalo(dia, cumple);
        await mostrarRegaloDirecto(dia, cumple);
    }
    estadoRegalo.ocupado = false;
}

// Vuelve todas las piezas a su posición inicial (la define el CSS) y carga el contenido del día:
// el carrusel con la carta y las fotos, o la sorpresa de reserva si ese día no tiene nada
function prepararRegalo(dia, cumple) {
    limpiarRegalo();
    const regalo = regaloDe(dia);
    $("regalo").classList.toggle("regalo--cumple", cumple);
    $("regalo-fecha").textContent = capitalizar(fechaLarga(dia));
    const imagen = $("regalo-imagen");
    if (!tieneContenido(regalo)) {
        imagen.src = IMAGEN_SORPRESA;
        imagen.alt = "Sorpresa";
    } else {
        imagen.removeAttribute("src");   // No hace falta bajar la sorpresa de reserva
        imagen.alt = "";
    }
    armarCarrusel(dia);   // Recibe el día (no el regalo) para saber si su carta ya se abrió
    $("torta").hidden = !cumple;
}

// Lo que sale de la caja: el carrusel (si el día tiene carta o fotos) o la sorpresa de reserva.
// "caja": si se pasa, el regalo sale de adentro de esa caja, que baja y se va al mismo tiempo;
// si no se pasa, aparece directo (regalo ya abierto)
async function revelarRegalo(dia, caja) {
    const desdeLaCaja = Boolean(caja);
    if (tieneContenido(regaloDe(dia))) {
        await Promise.all([desdeLaCaja ? bajarCaja(caja) : null, revelarCarrusel(desdeLaCaja)]);
        return;
    }
    const sorpresa = $("regalo-sorpresa");
    if (desdeLaCaja) {
        // Sube hasta -10% (no más): con el rebote del resorte, más alto pisaba la fecha de arriba
        await subirDeLaCaja(sorpresa, 38, -10);
        await Promise.all([bajarCaja(caja), acomodar(sorpresa, -10)]);
        sorpresa.classList.add("flotando");
        return;
    }
    sorpresa.classList.add("fija", "flotando");
    if (!MOVIMIENTO_REDUCIDO) {
        sorpresa.animate(
            [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1.06)", offset: 0.6 }, { opacity: 1, transform: "scale(1)" }],
            { duration: 550, easing: "cubic-bezier(.22, 1, .36, 1)" }
        );
    }
}

// Frena y borra todo lo que quedó de la última vez (animaciones, globos, textos, carrusel)
function limpiarRegalo() {
    limpiarCarrusel();
    ["caja-regalo", "caja-regalo-tapa", "regalo-sorpresa", "torta"].forEach((id) => reiniciarPieza($(id)));
    document.querySelectorAll("#torta .llama").forEach((llama) => {
        reiniciarPieza(llama);
        llama.classList.remove("encendida");
    });
    $("regalo-sorpresa").classList.remove("flotando", "fija");
    $("rayos").classList.remove("visible");
    $("globos").textContent = "";
    $("intro-cumple").textContent = "";
    $("regalo-fecha").classList.remove("visible", "ya-entro");
    ponerTitulo("");
    const texto = $("regalo-texto");
    texto.classList.remove("visible", "ya-entro");
    texto.textContent = "";
    const boton = $("boton-regalo");
    boton.classList.remove("visible", "ya-entro");
    boton.disabled = true;
}

// Cancela las animaciones de una pieza y le saca lo que dejaron escrito (vuelve a su estado del CSS)
function reiniciarPieza(el) {
    if (!el) return;
    el.getAnimations().forEach((animacion) => animacion.cancel());
    el.style.transform = "";
    el.style.opacity = "";
    el.style.transformOrigin = "";
}

// Fecha del regalo (pastilla de arriba): entra subiendo
function mostrarFecha() {
    const fecha = $("regalo-fecha");
    fecha.classList.remove("visible", "ya-entro");
    void fecha.offsetWidth; // Reinicia la animación de entrada
    fecha.classList.add("visible");
}

// Separa el título en letras (agrupadas por palabra, así no se cortan a la mitad) para que salten de a una
function ponerTitulo(texto) {
    const titulo = $("regalo-titulo");
    titulo.classList.remove("visible", "ya-entro");
    titulo.textContent = "";
    if (texto) titulo.setAttribute("aria-label", texto);
    else titulo.removeAttribute("aria-label");
    if (!texto) return;

    let indice = 0;
    const palabras = texto.split(" ");
    palabras.forEach((palabra, i) => {
        const grupo = document.createElement("span");
        grupo.className = "palabra";
        grupo.setAttribute("aria-hidden", "true");
        [...palabra].forEach((caracter) => {
            const letra = document.createElement("span");
            letra.className = "letra";
            letra.textContent = caracter;
            letra.style.animationDelay = `${indice * 28}ms`;
            indice++;
            grupo.appendChild(letra);
        });
        titulo.appendChild(grupo);
        if (i < palabras.length - 1) {
            titulo.appendChild(document.createTextNode(" "));
            indice++;
        }
    });
}

// Hace saltar las letras del título y espera a que termine la última
function mostrarTitulo() {
    const titulo = $("regalo-titulo");
    titulo.classList.add("visible");
    if (MOVIMIENTO_REDUCIDO) return Promise.resolve();
    return esperar(titulo.querySelectorAll(".letra").length * 28 + 160);
}

// Cambia el texto de abajo del título y lo hace entrar subiendo
function mostrarTexto(texto) {
    const el = $("regalo-texto");
    el.classList.remove("visible", "ya-entro");
    el.textContent = texto;
    void el.offsetWidth; // Reinicia la animación de entrada (cuando el texto cambia en el cumpleaños)
    el.classList.add("visible");
}

// Cambia el texto, el ícono, la función y el color del botón del regalo
// (verde = continuar / ver el regalo, dorado = soplar las velas)
function ponerBotonRegalo(texto, nombreIcono, fase, variante) {
    const boton = $("boton-regalo");
    $("boton-regalo-texto").textContent = texto;
    $("boton-regalo-icono").textContent = nombreIcono;
    boton.classList.toggle("boton--verde", variante === "verde");
    boton.classList.toggle("boton--dorado", variante === "dorado");
    estadoRegalo.fase = fase;
}

// El botón entra desde abajo con rebote y recibe el foco (teclado y lectores de pantalla)
function mostrarBotonRegalo() {
    const boton = $("boton-regalo");
    boton.classList.remove("visible", "ya-entro");
    void boton.offsetWidth; // Reinicia la animación de entrada
    boton.disabled = false;
    boton.classList.add("visible");
    boton.focus({ preventScroll: true });
}

// El botón se va hacia abajo desvaneciéndose (entre las fases del cumpleaños)
async function esconderBotonRegalo() {
    const boton = $("boton-regalo");
    if (!MOVIMIENTO_REDUCIDO) {
        const salida = boton.animate(
            [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(16px)" }],
            { duration: 200, easing: "ease-in", fill: "forwards" }
        );
        await salida.finished;
        boton.classList.remove("visible", "ya-entro");
        salida.cancel();
    } else {
        boton.classList.remove("visible", "ya-entro");
    }
}

// Qué hace el botón según el momento
function accionBotonRegalo() {
    if (!estadoRegalo.abierto || estadoRegalo.ocupado) return;
    if (estadoRegalo.fase === "soplar") soplarVelas();
    else if (estadoRegalo.fase === "ver") verRegaloCumple();
    else if (estadoRegalo.fase === "cerrar") cerrarRegalo();
}

// ---------- Piezas de la animación de la caja ----------

// La caja sube desde abajo con resorte y un pequeño giro que se asienta
function subirCaja(caja) {
    return animar(caja, 820, (t) => ({
        transform: `translateY(${resorte(150, 0, t, 5, 1).toFixed(2)}%) rotate(${resorte(-12, 0, t, 5, 1).toFixed(2)}deg) scale(1, 1)`,
        opacity: Math.min(1, t * 5)
    }));
}

// Se sacude apoyada en su base, como si no aguantara las ganas de abrirse ("fuerza" la hace más intensa)
function sacudirCaja(caja, fuerza = 1) {
    return animarCuadros(caja, [
        { transform: "translateY(0%) rotate(0deg) scale(1, 1)" },
        { transform: `translateY(0%) rotate(${(-7 * fuerza).toFixed(1)}deg) scale(1.04, .96)`, offset: 0.2 },
        { transform: `translateY(-3%) rotate(${(6 * fuerza).toFixed(1)}deg) scale(.97, 1.04)`, offset: 0.45 },
        { transform: `translateY(0%) rotate(${(-3.5 * fuerza).toFixed(1)}deg) scale(1.02, .98)`, offset: 0.7 },
        { transform: "translateY(0%) rotate(0deg) scale(1, 1)" }
    ], 560, "ease-in-out");
}

// Se abre: la tapa sale volando, giran los rayos, flash y chispas, y la caja se aplasta del envión
function abrirTapa(escenario, caja, tapa, cantidadChispas, colores) {
    $("rayos").classList.add("visible");
    estallar(escenario);
    const r = caja.getBoundingClientRect();
    chispasDesde({ left: r.left + r.width * 0.15, top: r.top + r.height * 0.28, width: r.width * 0.7, height: r.height * 0.2 }, colores, cantidadChispas);
    animarCuadros(tapa, [
        { transform: "translate(0%, 0%) rotate(0deg)", opacity: 1 },
        { transform: "translate(-6%, -34%) rotate(-14deg)", opacity: 1, offset: 0.4 },
        { transform: "translate(-30%, -16%) rotate(-46deg)", opacity: 0 }
    ], 800, "cubic-bezier(.22, 1, .36, 1)");
    return animarCuadros(caja, [
        { transform: "translateY(0%) rotate(0deg) scale(1, 1)" },
        { transform: "translateY(0%) rotate(0deg) scale(1.08, .9)", offset: 0.3 },
        { transform: "translateY(0%) rotate(0deg) scale(.97, 1.04)", offset: 0.65 },
        { transform: "translateY(0%) rotate(0deg) scale(1, 1)" }
    ], 420);
}

// Lo que estaba adentro (sorpresa o torta) sube desde la caja, creciendo con resorte
function subirDeLaCaja(el, desdeY, hastaY) {
    return animar(el, 760, (t) => ({
        transform: `translateY(${resorte(desdeY, hastaY, t, 4.5, 0.9).toFixed(2)}%) scale(${resorte(0.5, 1.06, t, 4.5, 0.9).toFixed(3)})`,
        opacity: Math.min(1, t * 6)
    }));
}

// ...y se acomoda en su lugar
function acomodar(el, desdeY) {
    return animar(el, 650, (t) => ({
        transform: `translateY(${resorte(desdeY, 0, t, 5, 1).toFixed(2)}%) scale(${resorte(1.06, 1, t, 5, 1).toFixed(3)})`,
        opacity: 1
    }));
}

// La caja vacía baja y desaparece
function bajarCaja(caja) {
    return animarCuadros(caja, [
        { transform: "translateY(0%) rotate(0deg) scale(1, 1)", opacity: 1 },
        { transform: "translateY(40%) rotate(4deg) scale(.86, .86)", opacity: 0 }
    ], 480, "cubic-bezier(.55, 0, .75, .2)");
}

// ---------- Regalo de un día normal ----------
//  1. La caja sube desde abajo y se asienta
//  2. Se sacude dos veces, tranquila
//  3. La tapa sale volando, rayos y chispas, y la carta y las fotos salen desde adentro
//  4. La caja baja y se va; el carrusel queda en su lugar
//  5. El título salta letra por letra, aparece el texto y el botón
async function secuenciaRegalo(dia) {
    const escenario = $("regalo-escenario");
    const caja = $("caja-regalo");
    const tapa = $("caja-regalo-tapa");
    const colores = [leerVariable("--color-warning"), leerVariable("--color-blanco"), leerVariable("--regalo-caja-color")];

    mostrarFecha();
    await esperar(220);

    await subirCaja(caja);
    await esperar(260);

    await sacudirCaja(caja, 1);
    await esperar(220);
    await sacudirCaja(caja, 1.3);
    await esperar(60);

    abrirTapa(escenario, caja, tapa, 12, colores);
    marcarAbierto(dia);
    await revelarRegalo(dia, caja);

    ponerTitulo(tituloDe(dia));
    await mostrarTitulo();
    mostrarTexto(textoDe(dia));
    await esperar(150);
    ponerBotonRegalo("Continuar", "arrow_forward", "cerrar", "verde");
    mostrarBotonRegalo();
}

// Regalo ya abierto (o movimiento reducido): la carta y las fotos aparecen directo, con el título y el botón.
// El 18 vuelven a subir unos globos
async function mostrarRegaloDirecto(dia, cumple) {
    marcarAbierto(dia);
    mostrarFecha();
    $("rayos").classList.add("visible");
    // No se espera: el título salta mientras el carrusel aparece (si se cierra antes, la animación se cancela sin error)
    revelarRegalo(dia, null).catch(() => {});
    ponerTitulo(cumple ? TITULO_CUMPLE : tituloDe(dia));
    await mostrarTitulo();
    mostrarTexto(textoDe(dia));
    if (cumple) soltarGlobos(6);
    await esperar(MOVIMIENTO_REDUCIDO ? 0 : 150);
    ponerBotonRegalo("Continuar", "arrow_forward", "cerrar", "verde");
    mostrarBotonRegalo();
}

// Cierra el regalo y vuelve al calendario. Si era nuevo, el día se pone verde y se festeja
async function cerrarRegalo() {
    if (!estadoRegalo.abierto || estadoRegalo.ocupado || estadoRegalo.fase !== "cerrar" || estadoCarta.abierta || estadoAmpliada.abierta) return;
    estadoRegalo.ocupado = true;
    estadoCarrusel.listo = false;        // Mientras se va, el carrusel ya no responde a los toques
    const { dia, nuevo } = estadoRegalo;

    const regalo = $("regalo");
    regalo.classList.remove("visible");
    regalo.setAttribute("aria-hidden", "true");
    $("pagina").inert = false;
    controlCielo.reanudar();             // Las estrellas vuelven a moverse
    await esperar(MOVIMIENTO_REDUCIDO ? 0 : 380);

    limpiarRegalo();                     // Nada sigue animándose escondido
    actualizarCalendario(false);
    const celda = celdaDe(dia);
    if (nuevo) celebrarCelda(celda);
    if (celda) celda.focus({ preventScroll: true });

    Object.assign(estadoRegalo, { abierto: false, ocupado: false, nuevo: false, fase: "" });
}

// ============================================
// 3b) CARRUSEL DEL DÍA: SOBRE CON LA CARTA Y FOTOS CON MARCO
// Se pasa de una a otra deslizando de costado; en la compu también con las flechas, los puntitos o el teclado
// (esos deslizan con una animación propia: se ve el movimiento aunque la compu tenga las animaciones apagadas).
// RENDIMIENTO (celulares viejos):
// - El deslizado con el dedo y el "imán" que centra cada foto los hace el navegador solo (scroll-snap de CSS).
// - La que queda en el centro la detecta un IntersectionObserver (avisa solo cuando cambia), no un
//   "escuchador" del scroll que se ejecute en cada movimiento.
// - El achique de las fotos de los costados se mueve solo con scale y opacidad (placa de video).
// ============================================

function configurarCarrusel() {
    const carrusel = $("carrusel");
    if (!carrusel) return;

    // Detecta qué diapositiva quedó en el centro: la que se ve en más del 60%
    estadoCarrusel.observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting && entrada.intersectionRatio >= 0.6) {
                marcarActual(estadoCarrusel.diapositivas.indexOf(entrada.target));
            }
        });
    }, { root: carrusel, threshold: 0.6 });

    // Un solo "escuchador" para todo el carrusel:
    // - Tocar una de los costados la trae al centro.
    // - En la del centro: (v1.8) el sobre CERRADO se abre solo tocando el sello (lo rompe); tocar otra parte
    //   hace latir el sello para mostrar dónde tocar. El sobre ya abierto (carta leída) se abre tocando en
    //   cualquier parte (también la solapa, la carta asomada o el texto de abajo).
    //   La foto se amplía; el marco blanco da vuelta la foto, y del otro lado, cualquier parte
    carrusel.addEventListener("click", (evento) => {
        if (!puedeTocarCarrusel()) return;
        const diapositiva = evento.target.closest(".diapositiva");
        if (!diapositiva) return;
        const indice = estadoCarrusel.diapositivas.indexOf(diapositiva);
        if (indice !== estadoCarrusel.actual) {
            irADiapositiva(indice);
            return;
        }
        if (diapositiva.classList.contains("diapositiva--carta")) {
            const sobre = diapositiva.querySelector(".sobre");
            // (v1.8) "detail === 0": se apretó Enter o espacio con el sobre enfocado (teclado): cuenta como tocar el sello
            const tocoSello = !!evento.target.closest(".sobre-lacre") || evento.detail === 0;
            if (!sobre.classList.contains("sobre--abierto") && !tocoSello) {
                senalarSello(sobre);
                return;
            }
            abrirCarta(sobre);
            return;
        }
        const polaroid = evento.target.closest(".polaroid");
        if (!polaroid) return;
        const foto = evento.target.closest(".polaroid-foto");
        if (foto && !polaroid.classList.contains("polaroid--dorso")) {
            ampliarFoto(foto.querySelector("img"));
            return;
        }
        voltearFoto(polaroid);
    });

    // Teclado en el dorso de una foto (no es un <button> porque adentro se desliza el texto largo):
    // Enter o espacio la dan vuelta, como un botón
    carrusel.addEventListener("keydown", (evento) => {
        if ((evento.key === "Enter" || evento.key === " ") && evento.target.classList.contains("polaroid-dorso")) {
            evento.preventDefault();
            if (puedeTocarCarrusel()) voltearFoto(evento.target.closest(".polaroid"));
        }
    });

    // Si se toca el carrusel o se usa la rueda del mouse mientras se anima un deslizamiento, manda el dedo/mouse
    ["pointerdown", "touchstart", "wheel"].forEach((tipo) => {
        carrusel.addEventListener(tipo, frenarDeslizamiento, { passive: true });
    });

    $("carrusel-anterior").addEventListener("click", () => moverCarrusel(-1));
    $("carrusel-siguiente").addEventListener("click", () => moverCarrusel(1));
    $("carrusel-puntos").addEventListener("click", (evento) => {
        const punto = evento.target.closest(".carrusel-punto");
        if (punto) irADiapositiva(Number(punto.dataset.indice));
    });
}

// El carrusel responde recién cuando terminó de aparecer (no hace falta esperar al título ni al botón),
// y no mientras hay una carta o una foto ampliada encima
function puedeTocarCarrusel() {
    return estadoRegalo.abierto && estadoCarrusel.listo && !estadoCarta.abierta && !estadoAmpliada.abierta;
}

// Arma el carrusel del día: primero el sobre (si hay carta; abierto si ya se abrió alguna vez)
// y después las fotos, con sus puntitos
function armarCarrusel(dia) {
    const regalo = regaloDe(dia);
    const carrusel = $("carrusel");
    const puntos = $("carrusel-puntos");
    const diapositivas = [];
    if (regalo.carta) diapositivas.push(crearDiapositivaCarta(regalo.carta, cartasAbiertas.has(dia)));
    (regalo.fotos || []).forEach((foto, i) => diapositivas.push(crearDiapositivaFoto(foto, i)));

    const total = diapositivas.length;
    diapositivas.forEach((diapositiva, i) => {
        diapositiva.setAttribute("aria-label", `${i + 1} de ${total}`);
        if (total < 2) return;   // Con una sola cosa no hacen falta puntitos
        const punto = crearElemento("button", "carrusel-punto");
        punto.type = "button";
        punto.dataset.indice = i;
        punto.setAttribute("aria-label", `Ir a ${i + 1} de ${total}`);
        puntos.appendChild(punto);
    });

    carrusel.append(...diapositivas);
    estadoCarrusel.diapositivas = diapositivas;
    $("regalo-zona").classList.toggle("con-varias", total > 1);
    carrusel.scrollLeft = 0;
    marcarActual(0);
    diapositivas.forEach((diapositiva) => estadoCarrusel.observador.observe(diapositiva));
}

// Vacía el carrusel (al cerrar el regalo): así no quedan fotos ocupando memoria ni animaciones corriendo
function limpiarCarrusel() {
    frenarDeslizamiento();
    if (estadoCarrusel.observador) estadoCarrusel.observador.disconnect();
    estadoCarrusel.diapositivas = [];
    estadoCarrusel.actual = 0;
    estadoCarrusel.listo = false;
    $("carrusel").classList.remove("visible");
    $("carrusel").textContent = "";
    $("carrusel-puntos").classList.remove("visible", "ya-entro");
    $("carrusel-puntos").textContent = "";
    $("regalo-zona").classList.remove("con-carrusel", "con-varias");
}

// Cada diapositiva tiene una "pieza" adentro: la diapositiva se achica al irse al costado (CSS)
// y la pieza es la que salta al salir de la caja (script.js). Así las dos animaciones no se pisan
function crearDiapositiva(claseExtra) {
    const diapositiva = crearElemento("div", `diapositiva ${claseExtra}`);
    diapositiva.setAttribute("role", "group");
    diapositiva.setAttribute("aria-roledescription", "diapositiva");
    diapositiva.appendChild(crearElemento("div", "pieza"));
    return diapositiva;
}

// Diapositiva de la carta: el sobre con su lacre. Si la carta ya se abrió alguna vez, el sobre queda
// abierto (solapa arriba y la carta asomada) y al tocarlo solo sale la carta
// (v1.7) Recibe la ruta del .json de la carta: la empieza a bajar ya (mientras sale de la caja), así al tocar
// el sobre ya está lista. Cuando llega, su título se agrega a lo que leen los lectores de pantalla
function crearDiapositivaCarta(ruta, abierta) {
    const diapositiva = crearDiapositiva("diapositiva--carta");
    const sobre = crearElemento("button", abierta ? "sobre sobre--abierto" : "sobre");
    sobre.type = "button";
    const accion = abierta ? "Tocá para volver a leerla" : "Tocá el sello para abrirla";   // (v1.8) Cerrada: se abre con el sello
    sobre.setAttribute("aria-label", `Carta. ${accion}`);
    pedirCarta(ruta).then((carta) => {
        if (carta.titulo) sobre.setAttribute("aria-label", `Carta: ${carta.titulo}. ${accion}`);
    });
    sobre.innerHTML = partesSobre();
    diapositiva.firstChild.append(sobre, crearElemento("p", "sobre-etiqueta", abierta ? ETIQUETA_SOBRE_LEIDO : ETIQUETA_SOBRE));
    return diapositiva;
}

// Diapositiva de una foto: marco de papel con la foto, título y fecha abajo (el frente)
// y del otro lado la descripción (el dorso). Basado en las imágenes de referencia.
// - Tocar la foto: se abre sola, sin marco, en grande.
// - Tocar el marco blanco (o el pie con el título): se da vuelta. Del otro lado, tocando en cualquier parte
function crearDiapositivaFoto(foto, indice) {
    const diapositiva = crearDiapositiva("diapositiva--foto");
    const polaroid = crearElemento("div", "polaroid");
    // Cada foto apenas torcida, una para cada lado, como pegadas a mano
    polaroid.style.setProperty("--inclinacion", indice % 2 === 0 ? "-1.4deg" : "1.2deg");

    const giro = crearElemento("div", "polaroid-giro");

    // FRENTE: la foto es un botón (la amplía) y el pie con el título y la fecha es otro (la da vuelta, también
    // con el teclado). El resto del marco blanco no es botón, pero tocarlo la da vuelta igual (ver configurarCarrusel)
    const frente = crearElemento("div", "polaroid-cara polaroid-frente");
    const botonFoto = crearElemento("button", "polaroid-foto");
    botonFoto.type = "button";
    botonFoto.setAttribute("aria-label", `Ampliar la foto${foto.titulo ? ": " + foto.titulo : ""}`);
    const imagen = document.createElement("img");
    imagen.src = foto.imagen;
    imagen.alt = foto.alt || "";
    imagen.loading = "lazy";      // RENDIMIENTO: las fotos de más al costado se bajan recién cuando hacen falta
    imagen.decoding = "async";    // RENDIMIENTO: se preparan sin frenar la animación
    imagen.draggable = false;     // En la compu, arrastrar no "levanta" la foto
    botonFoto.appendChild(imagen);

    const pie = crearElemento("button", "polaroid-pie");
    pie.type = "button";
    pie.setAttribute("aria-label", `${foto.titulo || "Foto"}${foto.fecha ? ", " + foto.fecha : ""}. Tocá para leer la descripción`);
    const fecha = crearElemento("span", "polaroid-fecha");
    fecha.append(crearElemento("span", "", foto.fecha || ""), pistaVoltear());
    pie.append(crearElemento("span", "polaroid-titulo", foto.titulo || ""), fecha);
    // (v1.6) Sin la cinta rosa de arriba (se sacó a pedido): el frente es solo la foto y el pie
    frente.append(botonFoto, pie);

    // DORSO: "Descripción" y el texto. Toda la cara hace de botón (tocándola en cualquier lado vuelve al frente).
    // Empieza escondida para el teclado y los lectores de pantalla
    const dorso = crearElemento("div", "polaroid-cara polaroid-dorso");
    dorso.setAttribute("role", "button");
    dorso.setAttribute("aria-hidden", "true");
    dorso.tabIndex = -1;
    const encabezado = crearElemento("p", "polaroid-encabezado");
    encabezado.append(icono("edit_note"), crearElemento("span", "", "Descripción"));
    dorso.append(encabezado, crearElemento("p", "polaroid-descripcion", foto.descripcion || ""), pistaVoltear());

    giro.append(frente, dorso);
    polaroid.appendChild(giro);
    diapositiva.firstChild.appendChild(polaroid);
    return diapositiva;
}

// Ícono chiquito que avisa que la foto se puede dar vuelta (no es un botón: se toca el marco)
function pistaVoltear() {
    const pista = icono("flip_to_front");
    pista.classList.add("polaroid-pista");
    return pista;
}

// Marca la diapositiva del centro: puntito activo y flechas habilitadas o no
function marcarActual(indice) {
    const lista = estadoCarrusel.diapositivas;
    if (indice < 0 || indice >= lista.length) return;
    estadoCarrusel.actual = indice;
    lista.forEach((diapositiva, i) => diapositiva.classList.toggle("activa", i === indice));
    [...$("carrusel-puntos").children].forEach((punto, i) => {
        punto.classList.toggle("activo", i === indice);
        if (i === indice) punto.setAttribute("aria-current", "true");
        else punto.removeAttribute("aria-current");
    });
    $("carrusel-anterior").disabled = indice === 0;
    $("carrusel-siguiente").disabled = indice >= lista.length - 1;
}

// Lleva una diapositiva al centro deslizando el carrusel (flechas, puntitos, teclado o tocar una del costado)
function irADiapositiva(indice) {
    const lista = estadoCarrusel.diapositivas;
    if (!lista.length) return;
    const i = Math.max(0, Math.min(lista.length - 1, indice));
    const carrusel = $("carrusel");
    const diapositiva = lista[i];
    deslizarCarrusel(diapositiva.offsetLeft - (carrusel.clientWidth - diapositiva.offsetWidth) / 2);
}

// Una para la izquierda (-1) o para la derecha (+1)
function moverCarrusel(direccion) {
    irADiapositiva(estadoCarrusel.actual + direccion);
}

// Desliza el carrusel hasta "destino" con una animación propia: arranca rápido, se pasa un poquito y vuelve.
// Se hace a mano porque el deslizado "suave" del navegador se vuelve un salto cuando la compu tiene las
// animaciones del sistema desactivadas. Mientras dura, el imán de CSS queda apagado (clase "deslizando")
// RENDIMIENTO: solo cambia la posición del scroll en cada cuadro (no recalcula el diseño de la página)
function deslizarCarrusel(destino) {
    const carrusel = $("carrusel");
    frenarDeslizamiento();
    const maximo = carrusel.scrollWidth - carrusel.clientWidth;
    const final = Math.max(0, Math.min(maximo, Math.round(destino)));
    const inicio = carrusel.scrollLeft;
    const distancia = final - inicio;
    if (Math.abs(distancia) < 1) return;
    if (MOVIMIENTO_REDUCIDO) {
        carrusel.scrollLeft = final;
        return;
    }
    const duracion = Math.min(760, 440 + Math.abs(distancia) * 0.3);   // Más lejos, un poquito más de tiempo
    carrusel.classList.add("deslizando");
    let comienzo = 0;
    const paso = (marca) => {
        if (!comienzo) comienzo = marca;
        const t = Math.min(1, (marca - comienzo) / duracion);
        carrusel.scrollLeft = inicio + distancia * curvaRebote(t);
        if (t < 1) {
            estadoCarrusel.deslizando = requestAnimationFrame(paso);
        } else {
            estadoCarrusel.deslizando = 0;
            carrusel.classList.remove("deslizando");   // Vuelve el imán, justo en la foto de destino
        }
    };
    estadoCarrusel.deslizando = requestAnimationFrame(paso);
}

// Curva con rebote suave al llegar ("ease-out-back"): se pasa un ~6% del recorrido y vuelve
function curvaRebote(t) {
    const c1 = 1.2;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

// Corta un deslizamiento animado (lo toma el dedo o el mouse, o se cierra el regalo)
function frenarDeslizamiento() {
    if (!estadoCarrusel.deslizando) return;
    cancelAnimationFrame(estadoCarrusel.deslizando);
    estadoCarrusel.deslizando = 0;
    $("carrusel").classList.remove("deslizando");
}

// El carrusel aparece: la diapositiva del centro sale de la caja con resorte (o con un "pop" si es directo)
// y la de al lado entra desde el costado. Las que están más lejos no se animan (no se ven)
async function revelarCarrusel(desdeLaCaja) {
    const carrusel = $("carrusel");
    estadoCarrusel.listo = false;
    carrusel.scrollLeft = 0;
    carrusel.classList.add("visible");
    $("regalo-zona").classList.add("con-carrusel");
    const puntos = $("carrusel-puntos");
    puntos.classList.remove("visible", "ya-entro");
    void puntos.offsetWidth; // Reinicia la animación de entrada de los puntitos
    puntos.classList.add("visible");

    const [primera, segunda] = estadoCarrusel.diapositivas.map((d) => d.querySelector(".pieza"));
    if (MOVIMIENTO_REDUCIDO || !primera) {
        estadoCarrusel.listo = true;
        return;
    }
    if (segunda) {
        const entrada = segunda.animate(
            [{ transform: "translateX(60%) scale(.7)", opacity: 0 }, { transform: "translateX(0%) scale(1)", opacity: 1 }],
            { duration: 650, delay: desdeLaCaja ? 320 : 120, easing: "cubic-bezier(.34, 1.56, .64, 1)", fill: "backwards" }
        );
        entrada.finished.catch(() => {});   // Si se cierra antes de que termine, no pasa nada
    }
    const desdeY = desdeLaCaja ? 34 : 8;
    const desdeEscala = desdeLaCaja ? 0.3 : 0.6;
    const desdeGiro = desdeLaCaja ? -10 : -4;
    await animar(primera, 820, (t) => ({
        transform: `translateY(${resorte(desdeY, 0, t, 4.6, 0.9).toFixed(2)}%) scale(${resorte(desdeEscala, 1, t, 4.6, 0.9).toFixed(3)}) rotate(${resorte(desdeGiro, 0, t, 4.6, 0.9).toFixed(2)}deg)`,
        opacity: Math.min(1, t * 6)
    }));
    reiniciarPieza(primera);   // Queda sin transform propio (libera su capa de video)
    estadoCarrusel.listo = true;
    if (estadoRegalo.nuevo) pistaDeslizar();   // La primera vez que se abre el día: muestra que se puede deslizar
}

// PISTA DE DESLIZAR: en el celular (donde no hay flechas), la primera vez que se abre un día con varias cosas,
// el carrusel se corre solo un poquito hacia la siguiente y vuelve: así se nota que se puede deslizar.
// Si mientras tanto se toca el carrusel, se corta y manda el dedo (frenarDeslizamiento).
// RENDIMIENTO: solo cambia la posición del scroll en cada cuadro, igual que las flechas
async function pistaDeslizar() {
    const lista = estadoCarrusel.diapositivas;
    if (MOVIMIENTO_REDUCIDO || lista.length < 2) return;
    if (getComputedStyle($("carrusel-siguiente")).display !== "none") return;   // Hay flechas: no hace falta
    await esperar(650);
    const carrusel = $("carrusel");
    // Si ya deslizó, tocó algo o se cerró el regalo, no se muestra
    if (!puedeTocarCarrusel() || estadoCarrusel.actual !== 0 || estadoCarrusel.deslizando || carrusel.scrollLeft > 2) return;

    const empuje = lista[0].offsetWidth * 0.24;   // Un cuarto de foto: se asoma más la siguiente
    const duracion = 1150;
    carrusel.classList.add("deslizando");          // Sin imán mientras se mueve (si no, lo frena)
    let comienzo = 0;
    const paso = (marca) => {
        if (!comienzo) comienzo = marca;
        const t = Math.min(1, (marca - comienzo) / duracion);
        carrusel.scrollLeft = empuje * curvaPista(t);
        if (t < 1) {
            estadoCarrusel.deslizando = requestAnimationFrame(paso);
        } else {
            estadoCarrusel.deslizando = 0;
            carrusel.classList.remove("deslizando");
        }
    };
    estadoCarrusel.deslizando = requestAnimationFrame(paso);
}

// Ida y vuelta de la pista: va rápido y frena (primer 35%), se queda un instante y vuelve suave
function curvaPista(t) {
    if (t < 0.35) return 1 - Math.pow(1 - t / 0.35, 3);
    if (t < 0.45) return 1;
    const u = (t - 0.45) / 0.55;
    return 1 - (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
}

// La foto se da vuelta como una carta, con rebote (se pasa de largo y vuelve) y crece apenas en el medio del giro.
// Siempre gira para el mismo lado: frente → dorso (0° a 180°) y dorso → frente (180° a 360°, que es igual a 0°)
function voltearFoto(polaroid) {
    if (!polaroid || polaroid.dataset.girando === "1") return;
    const giro = polaroid.querySelector(".polaroid-giro");
    const frente = polaroid.querySelector(".polaroid-frente");
    const dorso = polaroid.querySelector(".polaroid-dorso");
    const aDorso = !polaroid.classList.contains("polaroid--dorso");
    const teniaFoco = polaroid.contains(document.activeElement);

    // El lado que queda atrás no se puede enfocar ni lo leen los lectores de pantalla
    polaroid.classList.toggle("polaroid--dorso", aDorso);
    frente.setAttribute("aria-hidden", String(aDorso));
    frente.querySelectorAll("button").forEach((boton) => { boton.tabIndex = aDorso ? -1 : 0; });
    dorso.setAttribute("aria-hidden", String(!aDorso));
    dorso.tabIndex = aDorso ? 0 : -1;
    if (teniaFoco) (aDorso ? dorso : frente.querySelector(".polaroid-pie")).focus({ preventScroll: true });
    vibrar(10);   // Golpecito al darse vuelta (solo en Android)
    if (MOVIMIENTO_REDUCIDO) return;

    polaroid.dataset.girando = "1";
    const desde = aDorso ? 0 : 180;
    animar(giro, 950, (t) => ({
        transform: `rotateY(${resorte(desde, desde + 180, t, 5, 1.1).toFixed(2)}deg) scale(${(1 + 0.08 * Math.sin(Math.PI * Math.min(1, t * 1.5))).toFixed(3)})`
    })).finally(() => {
        giro.style.transform = "";   // Queda el lado que marca el CSS (polaroid--dorso o no)
        delete polaroid.dataset.girando;
    }).catch(() => {});
}

// ============================================
// 3c) FOTO AMPLIADA: la foto sola (sin marco) crece desde su lugar hasta el centro de la pantalla.
// Se cierra tocando en cualquier lado (o con Escape) y vuelve achicándose a su marco
// ============================================

function configurarAmpliada() {
    const capa = $("ampliada");
    if (capa) capa.addEventListener("click", cerrarFoto);
}

async function ampliarFoto(miniatura) {
    if (!miniatura || estadoAmpliada.abierta) return;
    Object.assign(estadoAmpliada, { abierta: true, ocupada: true, origen: miniatura });
    const capa = $("ampliada");
    const imagen = $("ampliada-imagen");
    reiniciarPieza(imagen);                     // Saca lo que dejó la última vez que se cerró
    imagen.style.opacity = "0";                 // Invisible hasta que arranque la animación (no "parpadea" en grande)
    imagen.src = miniatura.currentSrc || miniatura.src;
    imagen.alt = miniatura.alt;
    $("ampliada-ayuda").classList.remove("ya-entro");
    capa.classList.add("visible");
    capa.setAttribute("aria-hidden", "false");
    $("regalo").inert = true;                   // Lo de atrás no se puede tocar ni enfocar

    try {
        // Es la misma foto que la del marco (ya está bajada): solo se espera a que esté lista para medirla
        if (!imagen.complete) await imagen.decode().catch(() => {});
        if (!MOVIMIENTO_REDUCIDO) {
            const desde = distanciaHasta(imagen, miniatura);
            await animar(imagen, 650, (t) => ({
                transform: `translate(${resorte(desde.x, 0, t, 5.5, 0.8).toFixed(1)}px, ${resorte(desde.y, 0, t, 5.5, 0.8).toFixed(1)}px) scale(${resorte(desde.k, 1, t, 5.5, 0.8).toFixed(3)})`,
                opacity: Math.min(1, 0.4 + t * 4)
            }));
        }
    } catch (error) {
        console.error("[Foto]", error);       // Si la animación falla, la foto igual queda a la vista
    }
    reiniciarPieza(imagen);
    estadoAmpliada.ocupada = false;
}

// Cuánto hay que mover y achicar la foto grande para que quede justo encima de la del marco
// (la del marco está recortada en cuadrado: la grande la tapa entera)
function distanciaHasta(imagen, miniatura) {
    const grande = imagen.getBoundingClientRect();
    const chica = miniatura.getBoundingClientRect();
    return {
        x: chica.left + chica.width / 2 - (grande.left + grande.width / 2),
        y: chica.top + chica.height / 2 - (grande.top + grande.height / 2),
        k: Math.max(chica.width / grande.width, chica.height / grande.height)
    };
}

async function cerrarFoto() {
    if (!estadoAmpliada.abierta || estadoAmpliada.ocupada) return;
    estadoAmpliada.ocupada = true;
    const capa = $("ampliada");
    const imagen = $("ampliada-imagen");
    const miniatura = estadoAmpliada.origen;
    capa.classList.remove("visible");          // El velo empieza a irse (la capa espera .3s antes de esconderse)
    if (!MOVIMIENTO_REDUCIDO && miniatura && miniatura.isConnected) {
        const hasta = distanciaHasta(imagen, miniatura);
        await animarCuadros(imagen, [
            { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
            { transform: `translate(${hasta.x.toFixed(1)}px, ${hasta.y.toFixed(1)}px) scale(${hasta.k.toFixed(3)})`, opacity: 0 }
        ], 300, "cubic-bezier(.4, 0, .2, 1)");
    } else {
        imagen.style.opacity = "0";
    }
    capa.setAttribute("aria-hidden", "true");
    $("regalo").inert = false;
    if (miniatura && miniatura.isConnected) miniatura.closest("button").focus({ preventScroll: true });
    Object.assign(estadoAmpliada, { abierta: false, ocupada: false, origen: null });
}

// ============================================
// 3d) CARTA: SOBRE QUE SE ABRE, CARTA DOBLADA QUE SALE Y SE DESPLIEGA
//  0. (v1.8, solo la primera vez) Se toca el sello del sobre del carrusel y se parte en pedazos que caen
//  1. Un sobre grande sale desde el sobre del carrusel y viaja al centro
//  2. (Solo la primera vez) La solapa se abre hacia arriba.
//     Después el sobre queda abierto para siempre (se guarda en el navegador)
//  3. La carta doblada en 3 sube y sale del sobre
//  4. El sobre se va para abajo; la carta doblada viaja al centro y crece
//  5. Se despliega: primero la parte de arriba y después la de abajo, con rebote de papel
//  6. Aparece la carta escrita (mismo tamaño y lugar que el papel desplegado) y sus textos entran de a uno
// (v1.6) La hoja mide siempre lo que necesita su texto. Si es más larga que la pantalla, el papel se despliega
// del tamaño de la pantalla, la carta escrita sigue para abajo y se desliza la carta entera (como un Word).
// Se cierra tocando afuera de la hoja o con Escape (ya no hay botón; "Tocá afuera para cerrar" está al final,
// debajo de la firma): la carta se vuelve a doblar y entra al sobre, que vuelve volando al carrusel (ver cerrarCarta).
// RENDIMIENTO: todo se mueve con transform y opacidad (las sombras y el papel no se redibujan)
// ============================================

function configurarCarta() {
    // Tocar afuera de la hoja (el fondo oscuro o el "Tocá afuera para cerrar") la cierra
    const capa = $("carta");
    if (capa) {
        capa.addEventListener("click", (evento) => {
            if (!evento.target.closest(".carta-hoja")) cerrarCarta();
        });
    }
}

// Cartas que ya se abrieron (su sobre queda abierto). Se guardan en el navegador por número de día
function cargarCartasAbiertas() {
    cartasAbiertas.clear();
    try {
        const lista = JSON.parse(leerAlmacen(CLAVE_CARTAS) || "[]");
        if (Array.isArray(lista)) {
            lista.forEach((dia) => {
                if (Number.isInteger(dia) && dia >= 1 && dia <= DIAS_DEL_MES) cartasAbiertas.add(dia);
            });
        }
    } catch (error) {
        // Guardado roto: todas las cartas vuelven a estar cerradas
    }
}

function marcarCartaAbierta(dia) {
    if (cartasAbiertas.has(dia)) return;
    cartasAbiertas.add(dia);
    guardarAlmacen(CLAVE_CARTAS, JSON.stringify([...cartasAbiertas].sort((a, b) => a - b)));
}

// ===== (v1.7) CARTAS EN ARCHIVOS .json =====
// Cada carta se baja una sola vez: se guarda la "promesa" por ruta y, si se vuelve a pedir, se reusa.
// "no-cache": el navegador pregunta si el archivo cambió (así una carta corregida se ve enseguida).
// Si no se puede bajar (no existe, el .json está mal escrito o la página se abrió con doble clic en vez de
// desde un servidor), sale una carta de aviso en vez de romperse
const cartasBajadas = new Map();

function pedirCarta(ruta) {
    if (!cartasBajadas.has(ruta)) {
        const pedido = fetch(ruta, { cache: "no-cache" })
            .then((respuesta) => {
                if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
                return respuesta.json();
            })
            .catch((error) => {
                console.error(`[Carta] No se pudo leer "${ruta}"`, error);
                cartasBajadas.delete(ruta);   // La próxima vez lo vuelve a intentar
                return {
                    titulo: "Esta carta se perdió en el correo",
                    parrafos: ["No se pudo abrir. Cerrala y volvé a intentar en un ratito."]
                };
            });
        cartasBajadas.set(ruta, pedido);
    }
    return cartasBajadas.get(ruta);
}

// ===== (v1.7) FORMATO DE LAS CARTAS (ver la guía arriba de CARTAS_PRUEBA) =====
// Se arman elementos de verdad (nunca se pega el texto como HTML): así un "<" del texto no rompe nada.

// Marcas de formato dentro de un texto y la etiqueta HTML que arma cada una.
// Las de 2 símbolos van antes que "*": así "**" se lee como negrita y no como dos cursivas
const MARCAS_FORMATO = [
    { marca: "**", etiqueta: "strong" },   // Negrita
    { marca: "__", etiqueta: "u" },        // Subrayado
    { marca: "~~", etiqueta: "s" },        // Tachado
    { marca: "==", etiqueta: "mark" },     // Remarcado (resaltador)
    { marca: "*", etiqueta: "em" }         // Cursiva
];

// Alineaciones que se pueden pedir con { "texto": "...", "alinear": "..." } → clase de la hoja
const ALINEACIONES = { centro: "carta-centro", derecha: "carta-derecha", justificado: "carta-justificado" };

// Cuántas veces seguidas aparece un símbolo desde una posición: "***hola" → 3
function largoDeRacha(texto, desde, simbolo) {
    let fin = desde;
    while (texto[fin] === simbolo) fin++;
    return fin - desde;
}

// Busca dónde se cierra una marca abierta, sin confundirla con las de adentro.
// Ej: en "**negrita *y cursiva***" la negrita cierra con los DOS ÚLTIMOS "*" (el primero es de la cursiva).
// Devuelve -1 si no se cierra (entonces los símbolos quedan escritos tal cual, como en "2 * 3")
function buscarCierre(texto, marca, desde) {
    const simbolo = marca[0];
    let i = desde;
    while (i < texto.length) {
        if (texto[i] === "\\") { i += 2; continue; }   // Símbolo escapado: no cuenta
        if (texto[i] !== simbolo) { i++; continue; }
        const racha = largoDeRacha(texto, i, simbolo);
        // Racha más corta que la marca: es de otra marca de adentro (ej: una cursiva dentro de la negrita)
        if (racha < marca.length) { i += racha; continue; }
        // Racha justa o más larga: la marca de afuera cierra con los últimos símbolos de la racha
        // (los primeros cierran las marcas de adentro). Nunca deja vacío el texto de adentro
        const cierre = i + racha - marca.length;
        if (cierre > desde) return cierre;
        i += racha;
    }
    return -1;
}

// Agrega texto común: cada "\n" es un salto de renglón dentro del mismo párrafo
function agregarTextoPlano(destino, texto) {
    texto.split("\n").forEach((renglon, i) => {
        if (i > 0) destino.appendChild(document.createElement("br"));
        if (renglon) destino.appendChild(document.createTextNode(renglon));
    });
}

// Lee las marcas de formato de un texto y las convierte en negrita, cursiva, etc. (se pueden anidar)
function agregarConFormato(destino, texto) {
    let pendiente = "";   // Texto común que todavía no se agregó
    const volcar = () => {
        agregarTextoPlano(destino, pendiente);
        pendiente = "";
    };
    let i = 0;
    while (i < texto.length) {
        // "\" adelante de un símbolo: se escribe tal cual, sin dar formato
        if (texto[i] === "\\" && i + 1 < texto.length) {
            pendiente += texto[i + 1];
            i += 2;
            continue;
        }
        const formato = MARCAS_FORMATO.find(({ marca }) => texto.startsWith(marca, i));
        // Una marca abre solo si lo que sigue no es un espacio (así "2 * 3" queda igual)
        const despues = formato ? texto[i + formato.marca.length] : "";
        if (formato && despues && !/\s/.test(despues)) {
            const inicio = i + formato.marca.length;
            const cierre = buscarCierre(texto, formato.marca, inicio);
            if (cierre !== -1) {
                volcar();
                const elemento = document.createElement(formato.etiqueta);
                agregarConFormato(elemento, texto.slice(inicio, cierre));
                destino.appendChild(elemento);
                i = cierre + formato.marca.length;
                continue;
            }
        }
        pendiente += texto[i];
        i++;
    }
    volcar();
}

// Convierte un renglón de "parrafos" en su elemento: título, punto de lista, cita, separador, espacio o párrafo.
// Devuelve { elemento } o, si es un punto de lista, { item, lista: "ul" | "ol", numero }
function bloqueDeCarta(bloque) {
    // Puede venir como texto solo o como { "texto": "...", "alinear": "centro" }
    const esObjeto = bloque && typeof bloque === "object";
    const texto = String(esObjeto ? bloque.texto || "" : bloque ?? "");
    const alineacion = esObjeto ? ALINEACIONES[bloque.alinear] : "";
    const conFormato = (etiqueta, clase, contenido) => {
        const elemento = crearElemento(etiqueta, clase);
        if (alineacion) elemento.classList.add(alineacion);
        agregarConFormato(elemento, contenido);
        return elemento;
    };
    let partes;

    // Renglón vacío: un espacio entre párrafos
    if (!texto.trim()) return { elemento: crearElemento("div", "carta-espacio") };
    // "---": línea separadora
    if (/^\s*-{3,}\s*$/.test(texto)) return { elemento: crearElemento("hr", "carta-separador") };
    // "# ", "## ", "### ": títulos de adentro de la carta (h3, h4 y h5: el título de la carta es el h2)
    if ((partes = texto.match(/^(#{1,3})\s+([\s\S]*)$/))) {
        const nivel = partes[1].length;
        return { elemento: conFormato(`h${nivel + 2}`, `carta-encabezado carta-encabezado--${nivel}`, partes[2]) };
    }
    // "> ": cita o frase destacada
    if ((partes = texto.match(/^>\s?([\s\S]*)$/))) return { elemento: conFormato("blockquote", "carta-cita", partes[1]) };
    // "- " o "* ": punto de una lista
    if ((partes = texto.match(/^[-*]\s+([\s\S]*)$/))) return { item: conFormato("li", "carta-item", partes[1]), lista: "ul" };
    // "1. " o "1) ": paso de una lista numerada (la lista arranca en el número del primero)
    if ((partes = texto.match(/^(\d+)[.)]\s+([\s\S]*)$/))) {
        return { item: conFormato("li", "carta-item", partes[2]), lista: "ol", numero: Number(partes[1]) };
    }
    return { elemento: conFormato("p", "carta-parrafo", texto) };
}

// Pone el título, los párrafos (con su formato) y la firma en la hoja.
// Cada texto entra subiendo, un poquito después del anterior (los primeros 8; el resto, junto con el 8.º)
function llenarCarta(carta) {
    const titulo = $("carta-titulo");
    const texto = $("carta-texto");
    const firma = $("carta-firma");
    titulo.textContent = "";
    agregarConFormato(titulo, String(carta.titulo || ""));   // (v1.7) El título también acepta formato
    texto.textContent = "";
    // "parrafos" es una lista; si viene un texto solo, se separa en párrafos por las líneas en blanco
    const parrafos = Array.isArray(carta.parrafos) ? carta.parrafos : String(carta.parrafos || carta.texto || "").split(/\n\s*\n/);
    // (v1.7) Los puntos de lista seguidos van juntos en la misma lista
    let lista = null;
    parrafos.forEach((parrafo) => {
        const bloque = bloqueDeCarta(parrafo);
        if (!bloque.item) {
            lista = null;
            texto.appendChild(bloque.elemento);
            return;
        }
        if (!lista || lista.tagName.toLowerCase() !== bloque.lista) {
            lista = crearElemento(bloque.lista, "carta-lista");
            if (bloque.numero && bloque.numero !== 1) lista.start = bloque.numero;
            texto.appendChild(lista);
        }
        lista.appendChild(bloque.item);
    });
    // (v1.7) La firma es siempre la misma (FIRMA_CARTA): el CSS la deja fija abajo a la derecha de la hoja
    firma.textContent = FIRMA_CARTA;

    [titulo, ...texto.children, firma].forEach((el, i) => {
        el.classList.remove("ya-entro");
        el.classList.add("carta-entra");
        el.style.animationDelay = `${Math.min(i, 8) * 90}ms`;
    });
    // (v1.6) Lo que se desliza es la capa (la carta entera), no la hoja: cada carta arranca desde arriba
    $("carta").scrollTop = 0;
}

// (v1.6) Alto del papel que se despliega: la hoja entera si entra en la pantalla; si es más larga, lo que se ve
// de ella (la pantalla sin los márgenes de arriba y abajo). Así una carta larga se despliega del tamaño de la
// pantalla y, cuando aparece la carta escrita, sigue para abajo.
// Cada doblez mide un tercio de ese papel (--alto-pliegue): ubica el sobre grande y el papel doblado, y las
// marcas de los dobleces de la hoja, que se repiten hacia abajo como en un papel largo doblado varias veces
function medirPapel() {
    const capa = $("carta");
    const estilo = getComputedStyle(capa);
    const visible = capa.clientHeight - parseFloat(estilo.paddingTop) - parseFloat(estilo.paddingBottom);
    const alto = Math.min($("carta-hoja").offsetHeight, visible);
    $("carta-escena").style.setProperty("--alto-pliegue", `${(alto / 3).toFixed(2)}px`);
    return alto;
}

// (v1.6) Si se bajó para leer, la carta sube sola hasta el principio antes de doblarse (se dobla donde se desplegó).
// Más rápido si bajó poco y nunca más de 0,7 s.
// RENDIMIENTO: solo cambia la posición del scroll en cada cuadro (no recalcula el diseño de la página)
function subirCarta(capa) {
    const inicio = capa.scrollTop;
    if (inicio <= 0) return Promise.resolve();
    const ms = Math.min(700, 250 + inicio * 0.25);
    return new Promise((resolver) => {
        const arranque = performance.now();
        const paso = (ahora) => {
            const t = Math.min(1, (ahora - arranque) / ms);
            const suave = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;   // Arranca y frena suave
            capa.scrollTop = inicio * (1 - suave);
            if (t < 1) requestAnimationFrame(paso);
            else resolver();
        };
        requestAnimationFrame(paso);
    });
}

// ===== (v1.8) EL SELLO SE ROMPE A MANO =====
// El sobre cerrado del carrusel ya no se abre tocándolo en cualquier parte: hay que tocar el sello.
//  1. El sello se hunde un poquito bajo el dedo
//  2. "Crac": se parte en pedazos (vibra en Android, salen chispitas) que se separan y se caen girando
//  3. Mientras caen, sigue la animación de siempre (el sobre se agranda, se abre la solapa, sale la carta...)
// El sobre queda sin sello (clase sobre--sello-roto). Con las animaciones apagadas, el sello solo desaparece.

// Cuántos pedazos salen del sello roto
const PEDAZOS_SELLO = 5;

async function romperSello(sobre) {
    const lacre = sobre.querySelector(".sobre-lacre");
    if (!MOVIMIENTO_REDUCIDO && lacre) {
        // Se mide antes de hundirlo: así los pedazos salen del tamaño real del sello
        const rect = lacre.getBoundingClientRect();
        await animarCuadros(lacre, [{ transform: "scale(1)" }, { transform: "scale(.86)" }], 110, "ease-out");
        pedazosDeSello(rect, 0.86);
        chispasDesde(rect, [leerVariable("--lacre"), leerVariable("--color-warning"), leerVariable("--color-blanco")], 6);
    }
    vibrar([14, 50, 22]);                       // "Crac" del sello: dos golpecitos (solo en Android)
    sobre.classList.add("sobre--sello-roto");   // El sello de verdad se esconde: en su lugar están los pedazos
    reiniciarPieza(lacre);
    // Se lo ve partirse y empezar a caer antes de que el sobre se agrande
    if (!MOVIMIENTO_REDUCIDO) await esperar(480);
}

// Pedazos del sello roto: copias del sello (rojo, con su corazón) recortadas en cuñas, con grietas en zigzag
// que salen del punto del golpe. Encajan justo, así al principio se ve el sello entero; después se separan
// un poquito ("crac"), salen cada uno para su lado y se caen girando hasta desaparecer.
// Viven en la capa de partículas (por encima de todo: así no los corta el borde del carrusel).
// "escalaInicial": arrancan hundidos como el sello apretado y vuelven a su tamaño al partirse.
// RENDIMIENTO: el recorte (clip-path) es fijo; lo único que se anima es transform y opacidad
function pedazosDeSello(rect, escalaInicial = 1) {
    const capa = $("particulas");
    if (!capa || !rect || !rect.width) return;
    const tamano = (rect.width + rect.height) / 2;
    const x0 = rect.left + rect.width / 2 - tamano / 2;
    const y0 = rect.top + rect.height / 2 - tamano / 2;
    const radianes = (grados) => (grados * Math.PI) / 180;
    // Punto (en % del sello) a "radio" % de distancia de "desde", en la dirección "grados"
    const puntoA = (desde, grados, radio) => ({
        x: desde.x + Math.cos(radianes(grados)) * radio,
        y: desde.y + Math.sin(radianes(grados)) * radio
    });
    const enTexto = (p) => `${p.x.toFixed(1)}% ${p.y.toFixed(1)}%`;
    const centro = { x: 50, y: 50 };
    // Donde se juntan las grietas: cerca del centro, apenas corrido (así no queda tan perfecto)
    const golpe = { x: 50 + (Math.random() - 0.5) * 12, y: 50 + (Math.random() - 0.5) * 12 };
    // Hacia dónde va cada grieta: repartidas parejo alrededor, con un poco de azar
    const inicio = Math.random() * 360;
    const angulos = Array.from({ length: PEDAZOS_SELLO }, (_, i) => inicio + (i * 360) / PEDAZOS_SELLO + (Math.random() - 0.5) * 22);
    // Cada grieta: dos quiebres en zigzag y la punta bien afuera del sello (85 %: así cada cuña se lleva
    // también su pedazo de borde y del labio 3D de abajo). Dos pedazos vecinos comparten la misma grieta
    const grietas = angulos.map((angulo) => [
        puntoA(golpe, angulo + (Math.random() - 0.5) * 30, 18),
        puntoA(golpe, angulo + (Math.random() - 0.5) * 30, 36),
        puntoA(centro, angulo, 85)
    ]);

    const pedazos = [];
    const caidas = [];   // Promesas de las animaciones de los pedazos
    for (let i = 0; i < PEDAZOS_SELLO; i++) {
        const siguiente = (i + 1) % PEDAZOS_SELLO;
        const anguloSiguiente = siguiente === 0 ? angulos[0] + 360 : angulos[siguiente];
        const medio = (angulos[i] + anguloSiguiente) / 2;   // Para ese lado sale disparado el pedazo
        // Contorno: del golpe por una grieta hasta afuera, el borde de afuera y vuelta por la grieta de al lado
        const contorno = [golpe, ...grietas[i], puntoA(centro, medio, 85), ...[...grietas[siguiente]].reverse()];

        const pedazo = crearElemento("span", "particula sello-pedazo");
        pedazo.style.setProperty("--tamano-sello", `${tamano.toFixed(1)}px`);
        pedazo.style.clipPath = `polygon(${contorno.map(enTexto).join(", ")})`;
        pedazo.style.transformOrigin = enTexto(puntoA(golpe, medio, 30));   // Gira sobre su propio centro, no el del sello
        pedazo.appendChild(icono("favorite"));
        capa.appendChild(pedazo);
        pedazos.push(pedazo);

        // Recorrido: primero se separa un poquito del golpe ("crac"); después sale para su lado, sube apenas y cae
        const dx = Math.cos(radianes(medio));
        const dy = Math.sin(radianes(medio));
        const separacion = 4 + Math.random() * 3;               // Píxeles que se abre la grieta
        const vx = dx * (26 + Math.random() * 26);              // Cuánto se va para el costado
        const vy = dy * 18 - 30 - Math.random() * 20;           // Saltito para arriba (negativo = sube)
        const caida = 260 + Math.random() * 90;                 // Cuánto cae (crece al cuadrado: gravedad)
        const giro = (dx >= 0 ? 1 : -1) * (90 + Math.random() * 150);
        caidas.push(animar(pedazo, 1100, (t) => {
            const crac = 1 - Math.pow(1 - Math.min(1, t / 0.14), 3);   // Primer 14 %: se parte (frena suave)
            const vuelo = Math.max(0, (t - 0.14) / 0.86);               // Después: vuela y cae
            const x = x0 + dx * separacion * crac + vx * vuelo;
            const y = y0 + dy * separacion * crac + vy * vuelo + caida * vuelo * vuelo;
            const escala = escalaInicial + (1 - escalaInicial) * crac;
            const opacidad = vuelo < 0.6 ? 1 : 1 - (vuelo - 0.6) / 0.4;   // Se desvanece al final de la caída
            return {
                transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(giro * vuelo).toFixed(1)}deg) scale(${escala.toFixed(3)})`,
                opacity: opacidad.toFixed(3)
            };
        }));
    }
    // RENDIMIENTO: se borran todos juntos, cuando terminó el último
    Promise.allSettled(caidas).then(() => pedazos.forEach((pedazo) => pedazo.remove()));
}

// Se tocó el sobre cerrado pero no el sello: el sello da un saltito para mostrar dónde hay que tocar
function senalarSello(sobre) {
    pop(sobre.querySelector(".sobre-lacre"), 1.3, 450);
}

async function abrirCarta(sobreChico) {
    const dia = estadoRegalo.dia;
    const regalo = regaloDe(dia);
    if (!regalo.carta || !sobreChico || estadoCarta.abierta) return;
    const yaAbierta = sobreChico.classList.contains("sobre--abierto");
    Object.assign(estadoCarta, { abierta: true, ocupada: true, sobre: sobreChico });

    // (v1.8) Sobre cerrado: primero se rompe el sello ahí mismo, en el carrusel (se tocó el sello), y recién
    // después empieza lo de siempre (el sobre se agranda, se abre la solapa...). Mientras, estadoCarta ya está
    // "abierta" y "ocupada": no se puede tocar dos veces ni cerrar el regalo, y lo de atrás queda quieto
    $("regalo").inert = true;
    if (!yaAbierta) await romperSello(sobreChico);

    const capa = $("carta");
    const hoja = $("carta-hoja");
    const sobre = $("carta-sobre");
    const pliegos = $("pliegos");
    const cartaChica = sobre.querySelector(".sobre-carta");

    limpiarCarta();
    sobre.classList.remove("sobre--escondido");             // (v1.6) El sobre grande se muestra recién ahora
    sobre.classList.add("sobre--sello-roto");               // (v1.8) El sobre grande ya no tiene sello: se rompió en el carrusel
    if (yaAbierta) sobre.classList.add("sobre--abierto");   // El sobre grande también arranca abierto
    // (v1.7) La carta se lee de su .json. Casi siempre ya está bajada (se pide al armar el carrusel del día);
    // si no, se espera acá (estadoCarta.ocupada sigue en true: no se puede cerrar ni tocar dos veces)
    llenarCarta(await pedirCarta(regalo.carta));
    capa.classList.add("visible", "animando");              // "animando": no se desliza mientras se abre
    capa.setAttribute("aria-hidden", "false");
    // Lo de atrás no se puede tocar ni enfocar mientras se lee la carta ((v1.8) se bloquea arriba, desde el sello)
    // (v1.6) Alto del papel que se despliega (en una carta larga, el de la pantalla) y de cada doblez
    const altoPapel = medirPapel();

    try {
        if (!MOVIMIENTO_REDUCIDO) await animacionSobre(sobreChico, sobre, cartaChica, pliegos, hoja, yaAbierta, altoPapel);
    } catch (error) {
        // Si alguna animación falla, igual se muestra la carta
        console.error("[Carta]", error);
    }
    capa.classList.remove("animando");   // Ya se puede deslizar la carta
    marcarCartaAbierta(dia);
    sobreChico.classList.add("sobre--afuera");
    hoja.classList.add("visible");
    pliegos.classList.remove("visible");
    sobre.classList.add("sobre--escondido");

    // Ya no hay botón para cerrar: aparece "Tocá afuera para cerrar" abajo y la hoja recibe el foco
    // (con el teclado se desliza con las flechas y se cierra con Escape)
    $("carta-ayuda").classList.add("visible");
    hoja.focus({ preventScroll: true });
    estadoCarta.ocupada = false;
}

// Cuánto hay que correr la carta del sobre grande para que quede asomada a la MISMA altura (proporcional)
// que en el sobre del carrusel. Se mide ahí porque la carta del sobre grande es más baja: con el mismo
// porcentaje quedaba hundida. El sobre del carrusel tiene que estar abierto (clase sobre--abierto)
function asomadaDe(sobreChico, sobre, cartaChica) {
    const rSobre = sobreChico.getBoundingClientRect();
    const rCarta = sobreChico.querySelector(".sobre-carta").getBoundingClientRect();
    return ((rCarta.top - rSobre.top) / rSobre.height) * sobre.offsetHeight - cartaChica.offsetTop;
}

// La animación completa del sobre (pasos 1 a 6 de arriba). "yaAbierta": se saltea la solapa.
// (v1.8) El lacre ya no se rompe acá: se rompió antes, a mano, en el carrusel (ver romperSello)
// "alto": alto del papel que se despliega (ver medirPapel)
async function animacionSobre(sobreChico, sobre, cartaChica, pliegos, hoja, yaAbierta, alto) {
    const solapa = sobre.querySelector(".sobre-solapa");

    // Medidas del papel que se despliega (la carta escrita ya está en su lugar, invisible). Doblado en 3 mide
    // lo mismo de ancho y un tercio de alto: la carta de adentro del sobre tiene esa misma forma, achicada para
    // que entre. (v1.6) El alto ya no es el de la hoja entera: en una carta larga es el de la pantalla
    const ancho = hoja.offsetWidth;
    const anchoSobre = sobre.offsetWidth;
    const altoSobre = sobre.offsetHeight;
    const escala = Math.min((anchoSobre * 0.84) / ancho, (altoSobre * 0.8) / (alto / 3));
    cartaChica.style.width = `${(ancho * escala).toFixed(1)}px`;
    cartaChica.style.height = `${((alto / 3) * escala).toFixed(1)}px`;
    cartaChica.style.left = `${((anchoSobre - ancho * escala) / 2).toFixed(1)}px`;
    // Si el sobre ya estaba abierto, la carta arranca asomada (igual que en el sobre del carrusel)
    const asomada = yaAbierta ? asomadaDe(sobreChico, sobre, cartaChica) : 0;
    cartaChica.style.transform = `translateY(${asomada.toFixed(1)}px)`;

    // 1) El sobre grande arranca justo donde está el del carrusel (mismo lugar y tamaño) y viaja al centro
    const r1 = sobreChico.getBoundingClientRect();
    const r2 = sobre.getBoundingClientRect();
    const dx = r1.left + r1.width / 2 - (r2.left + r2.width / 2);
    const dy = r1.top + r1.height / 2 - (r2.top + r2.height / 2);
    const k = r1.width / r2.width;
    sobreChico.classList.add("sobre--afuera");
    await animar(sobre, 700, (t) => ({
        transform: `translate(${resorte(dx, 0, t, 5, 0.85).toFixed(1)}px, ${resorte(dy, 0, t, 5, 0.85).toFixed(1)}px) scale(${resorte(k, 1, t, 5, 0.85).toFixed(3)})`
    }));
    await esperar(80);

    // 2) Solo la primera vez: la solapa se abre hacia arriba ((v1.8) el sello ya se rompió en el carrusel).
    //    A mitad del giro (de canto) pasa atrás de la carta y toma el color de adentro del sobre
    if (!yaAbierta) {
        await animarCuadros(solapa, [
            { transform: "perspective(800px) rotateX(0deg)" },
            { transform: "perspective(800px) rotateX(90deg)" }
        ], 230, "cubic-bezier(.55, 0, .75, .2)");
        sobre.classList.add("sobre--abierto");
        marcarCartaAbierta(estadoRegalo.dia);   // Desde ahora el sobre queda abierto
        await animar(solapa, 560, (t) => ({ transform: `perspective(800px) rotateX(${resorte(90, 180, t, 5, 1).toFixed(2)}deg)` }));
    }

    // 3) La carta doblada sube hasta salir entera por arriba del sobre
    const subida = cartaChica.offsetTop + cartaChica.offsetHeight + 6;
    await animar(cartaChica, 700, (t) => ({ transform: `translateY(${resorte(asomada, -subida, t, 4.8, 0.8).toFixed(1)}px)` }));

    // 4) Cambio invisible: la carta de adentro del sobre se reemplaza por el papel doblado de verdad
    //    (mismo lugar, mismo tamaño). El sobre se va para abajo y el papel viaja al centro creciendo
    const rc = cartaChica.getBoundingClientRect();
    const rp = pliegos.getBoundingClientRect();
    const px = rc.left + rc.width / 2 - (rp.left + rp.width / 2);
    const py = rc.top + rc.height / 2 - (rp.top + rp.height / 2);
    const pk = rc.width / rp.width;
    pliegos.classList.add("visible");
    cartaChica.style.visibility = "hidden";
    animarCuadros(sobre, [
        { transform: "translateY(0%) scale(1)", opacity: 1 },
        { transform: "translateY(45%) scale(.9)", opacity: 0 }
    ], 460, "cubic-bezier(.55, 0, .75, .2)");
    await animar(pliegos, 760, (t) => ({
        transform: `translate(${resorte(px, 0, t, 5, 0.9).toFixed(1)}px, ${resorte(py, 0, t, 5, 0.9).toFixed(1)}px) scale(${resorte(pk, 1, t, 5, 0.9).toFixed(3)})`
    }));
    await esperar(60);

    // 5) Se despliega: primero la parte de arriba, después la de abajo
    await desplegarPliego(pliegos.querySelector(".pliego--arriba"), -180);
    await desplegarPliego(pliegos.querySelector(".pliego--abajo"), 180);

    // 6) Aparece la carta escrita encima del papel (el CSS la funde en .25s) y recién ahí se va el papel.
    //    (v1.6) Si la carta es larga, la hoja sigue para abajo, más allá del borde de la pantalla
    hoja.classList.add("visible");
    await esperar(260);
}

// Una parte del papel gira sobre su doblez hasta quedar plana, pasándose un poquito de largo (rebote de papel).
// Mientras está de canto se oscurece apenas (sombra), como el papel de verdad cuando le da menos luz
function desplegarPliego(pliego, desde) {
    const sombra = pliego.querySelector(".pliego-sombra");
    const angulo = (t) => resorte(desde, 0, t, 5.2, 1.05);
    animar(sombra, 680, (t) => ({ opacity: (Math.abs(Math.sin((angulo(t) * Math.PI) / 180)) * 0.5).toFixed(3) }));
    return animar(pliego, 680, (t) => ({ transform: `perspective(1200px) rotateX(${angulo(t).toFixed(2)}deg)` }));
}

// Cierra la carta (tocando afuera de la hoja o con Escape): es la animación de abrir, pero al revés.
//  0. (v1.6) Si se bajó para leer una carta larga, primero sube sola hasta el principio
//  1. La hoja escrita se funde y queda el papel en blanco, desplegado
//  2. Se dobla en 3: primero la parte de abajo y después la de arriba (mientras, el sobre vuelve a subir)
//  3. La carta doblada viaja achicándose hasta arriba de la boca del sobre y entra, hasta quedar asomada
//  4. El sobre vuelve volando a su lugar en el carrusel mientras se va el velo oscuro
async function cerrarCarta() {
    if (!estadoCarta.abierta || estadoCarta.ocupada) return;
    estadoCarta.ocupada = true;           // Evita el doble toque
    const capa = $("carta");
    const sobreChico = estadoCarta.sobre;
    // El sobre del carrusel queda abierto (con la carta asomada): se pone ya, así se puede medir a dónde vuelve
    if (sobreChico) sobreChico.classList.add("sobre--abierto");
    capa.classList.add("animando");       // (v1.6) No se puede deslizar mientras se guarda

    try {
        if (!MOVIMIENTO_REDUCIDO && sobreChico && sobreChico.isConnected) {
            await subirCarta(capa);       // (v1.6) Paso 0
            await animacionGuardar(sobreChico);
        }
    } catch (error) {
        // Si alguna animación falla, igual se cierra
        console.error("[Carta]", error);
    }
    capa.classList.remove("visible");
    capa.setAttribute("aria-hidden", "true");
    $("regalo").inert = false;
    limpiarCarta();

    if (sobreChico) {
        sobreChico.classList.remove("sobre--afuera");
        marcarSobreLeido(sobreChico);
        pop(sobreChico, 1.08, 420);       // Aterriza con un saltito
        sobreChico.focus({ preventScroll: true });
    }
    // La frase de abajo del título también cambia ("volver a leer tu carta")
    $("regalo-texto").textContent = textoDe(estadoRegalo.dia);
    Object.assign(estadoCarta, { abierta: false, ocupada: false, sobre: null });
}

// La animación de guardar la carta (pasos 1 a 4 de arriba)
async function animacionGuardar(sobreChico) {
    const capa = $("carta");
    const hoja = $("carta-hoja");
    const sobre = $("carta-sobre");
    const pliegos = $("pliegos");
    const cartaChica = sobre.querySelector(".sobre-carta");
    const arriba = pliegos.querySelector(".pliego--arriba");
    const abajo = pliegos.querySelector(".pliego--abajo");

    // 1) Abajo de la hoja escrita se pone el papel desplegado en blanco (mismo tamaño y lugar) y la hoja se funde.
    //    También se va el "Tocá afuera para cerrar"
    reiniciarPieza(pliegos);
    [arriba, abajo].forEach((pliego) => {
        reiniciarPieza(pliego);
        reiniciarPieza(pliego.querySelector(".pliego-sombra"));
        pliego.style.transform = "perspective(1200px) rotateX(0deg)";   // Plano (desplegado)
    });
    pliegos.classList.add("visible");
    hoja.classList.remove("visible");            // El CSS la funde en .25s
    animarCuadros($("carta-ayuda"), [{ opacity: 1 }, { opacity: 0 }], 200, "ease-out");
    await esperar(260);

    // 2) Se dobla: primero la parte de abajo (sube) y después la de arriba (baja y queda encima).
    //    Mientras se dobla la de arriba, el sobre (abierto) vuelve a subir desde abajo, atrás del papel
    await doblarPliego(abajo, 180);
    sobre.classList.remove("sobre--escondido");
    await Promise.all([
        doblarPliego(arriba, -180),
        animarCuadros(sobre, [
            { transform: "translateY(45%) scale(.9)", opacity: 0 },
            { transform: "translateY(0%) scale(1)", opacity: 1 }
        ], 460, "cubic-bezier(.2, .8, .3, 1)")
    ]);

    // 3) La carta doblada viaja achicándose hasta justo arriba de la boca del sobre (donde terminó de salir
    //    al abrirla: la carta de adentro del sobre sigue ahí, invisible) y se cambia por ella sin que se note
    const rc = cartaChica.getBoundingClientRect();
    const rp = pliegos.getBoundingClientRect();
    const px = rc.left + rc.width / 2 - (rp.left + rp.width / 2);
    const py = rc.top + rc.height / 2 - (rp.top + rp.height / 2);
    const pk = rc.width / rp.width;
    await animar(pliegos, 600, (t) => ({
        transform: `translate(${resorte(0, px, t, 5.5, 0.8).toFixed(1)}px, ${resorte(0, py, t, 5.5, 0.8).toFixed(1)}px) scale(${resorte(1, pk, t, 5.5, 0.8).toFixed(3)})`
    }));
    cartaChica.style.visibility = "";
    pliegos.classList.remove("visible");

    //    Entra al sobre (pasa por detrás del bolsillo de adelante) hasta quedar asomada como la del carrusel
    const subida = cartaChica.offsetTop + cartaChica.offsetHeight + 6;
    const asomada = asomadaDe(sobreChico, sobre, cartaChica);
    await animar(cartaChica, 520, (t) => ({ transform: `translateY(${resorte(-subida, asomada, t, 5.5, 0.85).toFixed(1)}px)` }));

    // 4) El sobre vuelve volando a su lugar en el carrusel (mismo lugar y tamaño que el chico) y se va el velo
    const r1 = sobreChico.getBoundingClientRect();
    const r2 = sobre.getBoundingClientRect();
    const dx = r1.left + r1.width / 2 - (r2.left + r2.width / 2);
    const dy = r1.top + r1.height / 2 - (r2.top + r2.height / 2);
    const k = r1.width / r2.width;
    capa.classList.add("sin-velo");
    await animarCuadros(sobre, [
        { transform: "translate(0px, 0px) scale(1)" },
        { transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${k.toFixed(3)})` }
    ], 480, "cubic-bezier(.5, 0, .2, 1)");
    // Cambio invisible: aparece el del carrusel y se esconde el grande (está justo encima)
    sobreChico.classList.remove("sobre--afuera");
    sobre.classList.add("sobre--escondido");
}

// Una parte del papel se dobla sobre su doblez hasta quedar encima del tercio del medio (de 0° a ±180°)
// y se asienta con un mini rebote. Mientras está de canto se oscurece apenas, igual que al desplegarse
function doblarPliego(pliego, hasta) {
    const sombra = pliego.querySelector(".pliego-sombra");
    const angulo = (t) => resorte(0, hasta, t, 6.5, 0.9);
    animar(sombra, 480, (t) => ({ opacity: (Math.abs(Math.sin((angulo(t) * Math.PI) / 180)) * 0.5).toFixed(3) }));
    return animar(pliego, 480, (t) => ({ transform: `perspective(1200px) rotateX(${angulo(t).toFixed(2)}deg)` }));
}

// El sobre del carrusel queda como "ya leído": etiqueta "Volver a leer" y su descripción para lectores de pantalla
function marcarSobreLeido(sobreChico) {
    sobreChico.classList.add("sobre--abierto");
    sobreChico.setAttribute("aria-label", "Carta leída. Tocá para volver a leerla");
    const etiqueta = sobreChico.parentElement.querySelector(".sobre-etiqueta");
    if (etiqueta) etiqueta.textContent = ETIQUETA_SOBRE_LEIDO;
}

// Vuelve todas las piezas de la carta a su estado inicial (el del CSS).
// (v1.6) El sobre grande queda ESCONDIDO (antes se volvía a mostrar): al cerrar la carta, la capa tarda 0,3 s
// en irse y en ese rato se veía el sobre grande cerrado (con el lacre) encima del carrusel.
// Ahora solo se muestra cuando se abre una carta (ver abrirCarta)
function limpiarCarta() {
    const sobre = $("carta-sobre");
    const pliegos = $("pliegos");
    const ayuda = $("carta-ayuda");
    sobre.classList.remove("sobre--abierto", "sobre--sello-roto");   // (v1.8) "sello-roto": lo vuelve a poner abrirCarta
    sobre.classList.add("sobre--escondido");
    $("carta").classList.remove("animando");
    [
        sobre, ...sobre.querySelectorAll(".sobre-carta, .sobre-solapa, .sobre-lacre"),
        pliegos, ...pliegos.querySelectorAll(".pliego, .pliego-sombra"),
        $("carta-escena"), ayuda
    ].forEach(reiniciarPieza);
    sobre.querySelector(".sobre-carta").style.visibility = "";
    pliegos.classList.remove("visible");
    $("carta-hoja").classList.remove("visible");
    $("carta").classList.remove("sin-velo");
    ayuda.classList.remove("visible", "ya-entro");
}

// ============================================
// 4) CUMPLEAÑOS (18 de febrero)
//  0. "Hoy es un día muy especial" aparece palabra por palabra en el centro
//  1. Sube una caja DORADA y se sacude tres veces, cada vez con más ganas, soltando chispitas
//  2. Se abre a lo grande (rayos dorados, confeti) y sale una torta
//  3. Las velas se encienden de a una; suben globos y salta "¡Feliz cumpleaños!"
//  4. Botón "Soplar las velas": se apagan con humito y hay festejo (confeti y más globos)
//  5. Botón "Ver tu regalo": la torta se va y aparece la sorpresa con un "pop"
// ============================================

async function secuenciaCumple(dia) {
    const escenario = $("regalo-escenario");
    const caja = $("caja-regalo");
    const tapa = $("caja-regalo-tapa");
    const torta = $("torta");
    const dorados = [leerVariable("--color-warning"), leerVariable("--color-warning-claro"), leerVariable("--color-blanco")];

    await introCumple(dorados);

    mostrarFecha();
    await esperar(200);

    await subirCaja(caja);
    await esperar(300);

    for (let i = 0; i < 3; i++) {
        chispasDesde(caja.getBoundingClientRect(), dorados, 3);
        await sacudirCaja(caja, 1 + i * 0.4);
        await esperar(i < 2 ? 240 : 80);
    }

    abrirTapa(escenario, caja, tapa, 16, dorados);
    confeti(30);
    marcarAbierto(dia);
    await subirDeLaCaja(torta, 14, -8);
    await Promise.all([bajarCaja(caja), acomodar(torta, -8)]);

    await esperar(150);
    await encenderVelas(dorados);

    soltarGlobos(8);
    ponerTitulo(TITULO_CUMPLE);
    await mostrarTitulo();
    mostrarTexto(TEXTO_SOPLAR);
    await esperar(220);
    ponerBotonRegalo("Soplar las velas", "air", "soplar", "dorado");
    mostrarBotonRegalo();
}

// "Hoy es un día muy especial": cada palabra sube con rebote, se queda un momento y todo se va hacia arriba
async function introCumple(dorados) {
    const capa = $("intro-cumple");
    if (!capa || MOVIMIENTO_REDUCIDO) return;
    capa.textContent = "";
    const palabras = TEXTO_INTRO_CUMPLE.split(" ").map((texto) => {
        const palabra = document.createElement("span");
        palabra.className = "intro-palabra";
        palabra.textContent = texto;
        capa.appendChild(palabra);
        return palabra;
    });

    const curva = "cubic-bezier(.22, 1, .36, 1)";
    for (const palabra of palabras) {
        palabra.animate(
            [
                { opacity: 0, transform: "translateY(18px) scale(.8)" },
                { opacity: 1, transform: "translateY(-3px) scale(1.06)", offset: 0.6 },
                { opacity: 1, transform: "none" }
            ],
            { duration: 560, easing: curva, fill: "forwards" }
        );
        await esperar(240);
    }
    await esperar(350);
    chispasDesde(palabras[Math.floor(palabras.length / 2)].getBoundingClientRect(), dorados, 8);
    await esperar(1100);

    const salida = capa.animate(
        [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-14px) scale(.97)" }],
        { duration: 450, easing: "ease-in", fill: "forwards" }
    );
    await salida.finished;
    capa.textContent = "";
    salida.cancel();
}

// Las llamas se encienden de a una, con un "pop" y chispitas doradas
async function encenderVelas(dorados) {
    const llamas = document.querySelectorAll("#torta .llama");
    for (const llama of llamas) {
        llama.classList.add("encendida");
        if (MOVIMIENTO_REDUCIDO) continue;
        llama.animate(
            [{ transform: "scale(0)" }, { transform: "scale(1.35)", offset: 0.55 }, { transform: "scale(1)" }],
            { duration: 380, easing: "ease-out" }
        );
        chispasDesde(llama.getBoundingClientRect(), dorados, 3);
        await esperar(280);
    }
}

// Soplar: las llamas se doblan y se apagan dejando humito; después, festejo
async function soplarVelas() {
    estadoRegalo.ocupado = true;
    const escenario = $("regalo-escenario");
    const torta = $("torta");
    const dorados = [leerVariable("--color-warning"), leerVariable("--color-warning-claro"), leerVariable("--color-blanco")];
    await esconderBotonRegalo();

    // La torta se inclina apenas con el soplido
    animarCuadros(torta, [
        { transform: "translateY(0%) scale(1, 1) rotate(0deg)" },
        { transform: "translateY(0%) scale(1.02, .98) rotate(-2deg)", offset: 0.4 },
        { transform: "translateY(0%) scale(1, 1) rotate(0deg)" }
    ], 600, "ease-in-out");

    for (const llama of document.querySelectorAll("#torta .llama")) {
        const rect = llama.getBoundingClientRect();
        animarCuadros(llama, [
            { transform: "scale(1) rotate(0deg)" },
            { transform: "scale(.85, 1.1) rotate(22deg)", offset: 0.45 },
            { transform: "scale(0) rotate(35deg)" }
        ], 420, "ease-in").then(() => llama.classList.remove("encendida"));
        setTimeout(() => humoDesde(rect), 260);
        await esperar(110);
    }
    await esperar(MOVIMIENTO_REDUCIDO ? 0 : 900);

    // ¡Festejo! Estallido, confeti, más globos y la torta salta de alegría
    estallar(escenario);
    confeti(40);
    soltarGlobos(6);
    chispasDesde(torta.getBoundingClientRect(), dorados, 8);
    animarCuadros(torta, [
        { transform: "translateY(0%) scale(1, 1)" },
        { transform: "translateY(-4%) scale(1.06, .94)", offset: 0.35 },
        { transform: "translateY(0%) scale(.98, 1.03)", offset: 0.7 },
        { transform: "translateY(0%) scale(1, 1)" }
    ], 520);
    mostrarTexto(TEXTO_DESEO);
    await esperar(MOVIMIENTO_REDUCIDO ? 0 : 600);
    ponerBotonRegalo("Ver tu regalo", "redeem", "ver", "verde");
    mostrarBotonRegalo();
    estadoRegalo.ocupado = false;
}

// La torta se va y aparecen la carta y las fotos (o la sorpresa de reserva) con un "pop", como un premio de Duolingo
async function verRegaloCumple() {
    estadoRegalo.ocupado = true;
    const escenario = $("regalo-escenario");
    const torta = $("torta");
    const sorpresa = $("regalo-sorpresa");
    await esconderBotonRegalo();

    await animarCuadros(torta, [
        { transform: "translateY(0%) scale(1)", opacity: 1 },
        { transform: "translateY(20%) scale(.6)", opacity: 0 }
    ], 420, "cubic-bezier(.55, 0, .75, .2)");

    estallar(escenario);
    chispasDesde(escenario.getBoundingClientRect(), [leerVariable("--color-warning"), leerVariable("--color-blanco"), leerVariable("--color-info")], 10);
    if (tieneContenido(regaloDe(estadoRegalo.dia))) {
        await revelarCarrusel(true);
    } else {
        sorpresa.style.transformOrigin = "50% 50%"; // El "pop" sale desde el centro
        await animarCuadros(sorpresa, [
            { opacity: 0, transform: "scale(.3) rotate(-10deg)" },
            { opacity: 1, transform: "scale(1.12) rotate(3deg)", offset: 0.55 },
            { opacity: 1, transform: "scale(.97) rotate(-1deg)", offset: 0.8 },
            { opacity: 1, transform: "scale(1) rotate(0deg)" }
        ], 800);
        sorpresa.classList.add("flotando");
    }

    // El título vuelve a saltar y abajo aparece el texto del regalo
    ponerTitulo(TITULO_CUMPLE);
    await mostrarTitulo();
    mostrarTexto(textoDe(estadoRegalo.dia));
    await esperar(150);
    ponerBotonRegalo("Continuar", "arrow_forward", "cerrar", "verde");
    mostrarBotonRegalo();
    estadoRegalo.ocupado = false;
}

// ============================================
// CIELO ESTRELLADO (canvas) — igual que el proyecto anterior
// Estrellas que titilan, se desplazan despacio y flotan un poquito, y estrellas fugaces.
// Optimizaciones (para que todo se vea fluido en celular):
// - Los halos de las estrellas brillantes se dibujan UNA vez como imagen y después solo se copian.
// - Los colores se preparan una sola vez.
// - Las estrellas chiquitas se dibujan como cuadraditos (mucho más barato que un círculo, y no se nota).
// - Resolución máxima 1.5x y menos estrellas en celular.
// - Con el velo del regalo encima, el cielo se congela (detrás del velo no se nota).
// ============================================

function iniciarCielo() {
    const canvas = $("cielo");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // Paleta de estrellas sacada del CSS, con su "peso" (qué tan seguido aparece cada color)
    const paleta = [
        { rgb: hexARgb(leerVariable("--estrella-blanca")), peso: 0.5 },
        { rgb: hexARgb(leerVariable("--estrella-azul")), peso: 0.3 },
        { rgb: hexARgb(leerVariable("--estrella-celeste")), peso: 0.2 }
    ];
    const colorFugaz = hexARgb(leerVariable("--estrella-fugaz"));
    const colorSolido = paleta.map((c) => `rgb(${c.rgb})`);

    // Halo pre-dibujado por color (imagen chiquita que después solo se copia)
    const halos = paleta.map((c) => {
        const tam = 64;
        const lienzo = document.createElement("canvas");
        lienzo.width = tam;
        lienzo.height = tam;
        const g = lienzo.getContext("2d");
        const degradado = g.createRadialGradient(tam / 2, tam / 2, 0, tam / 2, tam / 2, tam / 2);
        degradado.addColorStop(0, `rgba(${c.rgb}, 0.55)`);
        degradado.addColorStop(0.3, `rgba(${c.rgb}, 0.18)`);
        degradado.addColorStop(1, `rgba(${c.rgb}, 0)`);
        g.fillStyle = degradado;
        g.fillRect(0, 0, tam, tam);
        return lienzo;
    });

    let ancho = 0;
    let alto = 0;
    let anchoAnterior = 0;
    let escala = 1;          // Achica fugaces y halos en pantallas chicas
    let estrellas = [];
    let fugaces = [];
    let proximaFugaz = 0;
    let ultimoTiempo = 0;
    let tiempoCielo = 0;     // Reloj propio del cielo: no salta al volver a la pestaña
    let ultimoDibujo = 0;

    function colorAlAzar() {
        let tirada = Math.random();
        for (let i = 0; i < paleta.length; i++) {
            if (tirada < paleta[i].peso) return i;
            tirada -= paleta[i].peso;
        }
        return 0;
    }

    // Ajusta el canvas al tamaño real de la pantalla. Las estrellas se regeneran solo si cambia
    // el ancho, así no "saltan" al esconderse la barra del navegador
    function redimensionar() {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        ancho = canvas.clientWidth || window.innerWidth;
        alto = canvas.clientHeight || window.innerHeight;
        canvas.width = Math.round(ancho * dpr);
        canvas.height = Math.round(alto * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        escala = Math.max(0.6, Math.min(ancho / 600, 1));

        if (ancho !== anchoAnterior) {
            crearEstrellas();
            anchoAnterior = ancho;
        }
        if (MOVIMIENTO_REDUCIDO) dibujarCuadro(0, 0);
    }

    // Estrellas guardadas en proporción (0 a 1) para que se adapten a cualquier pantalla.
    // Se ordenan por color: así el color de relleno cambia solo 3 veces por cuadro
    function crearEstrellas() {
        const densidad = ancho < 600 ? 1100 : 1500;
        const cantidad = Math.min(Math.round((ancho * alto) / densidad), 600);
        estrellas = [];

        for (let i = 0; i < cantidad; i++) {
            const azar = Math.random();
            let radio;
            let brillo;
            let halo = false;

            if (azar < 0.80) {          // Polvo de estrellas lejano
                radio = Math.random() * 0.5 + 0.3;
                brillo = Math.random() * 0.35 + 0.2;
            } else if (azar < 0.97) {   // Estrellas medianas
                radio = Math.random() * 0.6 + 0.7;
                brillo = Math.random() * 0.35 + 0.45;
            } else {                    // Pocas brillantes, con halo y destello en cruz
                radio = Math.random() * 0.7 + 1.2;
                brillo = Math.random() * 0.2 + 0.75;
                halo = true;
            }

            const profundidad = Math.min(radio / 2, 1); // Las grandes parecen más cerca: se mueven más

            estrellas.push({
                px: Math.random(),
                py: Math.random(),
                radio,
                brillo,
                halo,
                color: colorAlAzar(),
                velocidad: Math.random() * 0.9 + 0.25,
                fase: Math.random() * Math.PI * 2,
                deriva: VELOCIDAD_DERIVA * (0.4 + 0.6 * profundidad),
                flotacion: Math.random() * 2.5 + 0.5,
                ritmoFlotacion: Math.random() * 0.25 + 0.1
            });
        }
        estrellas.sort((a, b) => a.color - b.color);
    }

    // Lo que sale por un borde entra por el opuesto
    function envolver(valor, limite) {
        const margen = 12;
        const total = limite + margen * 2;
        return ((((valor + margen) % total) + total) % total) - margen;
    }

    // ---------- ESTRELLAS FUGACES ----------

    function programarFugaz(tiempoActual) {
        proximaFugaz = tiempoActual + FUGAZ_MINIMO + Math.random() * (FUGAZ_MAXIMO - FUGAZ_MINIMO);
    }

    function crearFugaz() {
        const haciaLaDerecha = Math.random() < 0.5;
        const angulo = (Math.random() * 20 + 25) * (Math.PI / 180);
        fugaces.push({
            x: Math.random() * ancho * 0.8 + ancho * 0.1,
            y: Math.random() * alto * 0.4,
            dx: Math.cos(angulo) * (haciaLaDerecha ? 1 : -1),
            dy: Math.sin(angulo),
            velocidad: (Math.random() * 250 + 350) * escala,
            largo: (Math.random() * 120 + 100) * escala,
            vida: 0,
            duracion: Math.random() * 0.8 + 1.1
        });
    }

    function dibujarFugaces(delta) {
        fugaces = fugaces.filter((f) => f.vida < f.duracion);

        for (const f of fugaces) {
            f.vida += delta;
            f.x += f.dx * f.velocidad * delta;
            f.y += f.dy * f.velocidad * delta;

            const alfa = Math.sin((f.vida / f.duracion) * Math.PI);
            const colaX = f.x - f.dx * f.largo;
            const colaY = f.y - f.dy * f.largo;

            const estela = ctx.createLinearGradient(f.x, f.y, colaX, colaY);
            estela.addColorStop(0, `rgba(${colorFugaz}, ${alfa * 0.9})`);
            estela.addColorStop(1, `rgba(${colorFugaz}, 0)`);

            ctx.strokeStyle = estela;
            ctx.lineWidth = 1.3;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(f.x, f.y);
            ctx.lineTo(colaX, colaY);
            ctx.stroke();

            ctx.globalAlpha = alfa;
            ctx.drawImage(halos[0], f.x - 8, f.y - 8, 16, 16);
            ctx.globalAlpha = 1;
        }
    }

    // ---------- DIBUJO DE CADA CUADRO ----------

    function dibujarCuadro(tiempo, delta) {
        ctx.clearRect(0, 0, ancho, alto);
        let colorActual = -1;

        for (let i = 0; i < estrellas.length; i++) {
            const e = estrellas[i];
            const titileo = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(tiempo * e.velocidad + e.fase));
            const alfa = e.brillo * titileo;

            const avance = MOVIMIENTO_REDUCIDO ? 0 : tiempo * e.deriva;
            const flotarX = MOVIMIENTO_REDUCIDO ? 0 : Math.sin(tiempo * e.ritmoFlotacion + e.fase) * e.flotacion;
            const flotarY = MOVIMIENTO_REDUCIDO ? 0 : Math.cos(tiempo * e.ritmoFlotacion * 0.8 + e.fase) * e.flotacion;
            const x = envolver(e.px * ancho + avance + flotarX, ancho);
            const y = envolver(e.py * alto - avance * 0.3 + flotarY, alto);

            if (e.color !== colorActual) {
                colorActual = e.color;
                ctx.fillStyle = colorSolido[colorActual];
                ctx.strokeStyle = colorSolido[colorActual];
            }
            ctx.globalAlpha = alfa;

            if (e.halo) {
                const radioHalo = e.radio * 7 * escala;
                ctx.drawImage(halos[e.color], x - radioHalo, y - radioHalo, radioHalo * 2, radioHalo * 2);
                const largo = e.radio * 6 * titileo * escala;
                ctx.globalAlpha = alfa * 0.35;
                ctx.lineWidth = 0.6;
                ctx.beginPath();
                ctx.moveTo(x - largo, y);
                ctx.lineTo(x + largo, y);
                ctx.moveTo(x, y - largo);
                ctx.lineTo(x, y + largo);
                ctx.stroke();
                ctx.globalAlpha = alfa;
                ctx.beginPath();
                ctx.arc(x, y, e.radio, 0, Math.PI * 2);
                ctx.fill();
            } else if (e.radio < 0.9) {
                const lado = e.radio * 1.8;
                ctx.fillRect(x - lado / 2, y - lado / 2, lado, lado);
            } else {
                ctx.beginPath();
                ctx.arc(x, y, e.radio, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.globalAlpha = 1;

        if (!MOVIMIENTO_REDUCIDO) {
            if (tiempo >= proximaFugaz) {
                crearFugaz();
                programarFugaz(tiempo);
            }
            dibujarFugaces(delta);
        }
    }

    // Bucle de animación a 30 cuadros por segundo (las estrellas se mueven muy despacio).
    // RENDIMIENTO: mientras hay un velo encima (regalo abierto o bienvenida) el bucle se DETIENE del todo
    let pausado = false;
    let bucleActivo = false;

    function bucle(marca) {
        if (pausado) {
            bucleActivo = false;
            return;
        }
        requestAnimationFrame(bucle);
        if (marca - ultimoDibujo < 1000 / 30 - 2) return;
        ultimoDibujo = marca;
        const ahora = marca / 1000;
        const delta = Math.min(ahora - ultimoTiempo, 0.1);
        ultimoTiempo = ahora;
        tiempoCielo += delta;
        dibujarCuadro(tiempoCielo, delta);
    }

    // Arranca el bucle (si no estaba corriendo). El primer cuadro solo toma la hora,
    // así las estrellas siguen desde donde quedaron, sin saltar
    function arrancarBucle() {
        if (bucleActivo || MOVIMIENTO_REDUCIDO) return;
        bucleActivo = true;
        requestAnimationFrame((marca) => {
            ultimoTiempo = marca / 1000;
            bucle(marca);
        });
    }

    // "cielo-quieto" en el body: el CSS además frena la luna y esconde la página de abajo
    controlCielo.pausar = () => {
        pausado = true;
        document.body.classList.add("cielo-quieto");
    };
    controlCielo.reanudar = () => {
        pausado = false;
        document.body.classList.remove("cielo-quieto");
        arrancarBucle();
    };

    // Al girar el celular se redimensiona, con una pequeña espera para no recalcular de más
    let temporizadorResize;
    window.addEventListener("resize", () => {
        clearTimeout(temporizadorResize);
        temporizadorResize = setTimeout(redimensionar, 150);
    });

    redimensionar();

    if (!MOVIMIENTO_REDUCIDO) {
        programarFugaz(2.5);
        arrancarBucle();
    }
}

// ============================================
// PRUEBA: ELEGIR EL "DÍA DE HOY" (BORRAR EN EL PRODUCTO FINAL)
// Botón dorado arriba a la derecha: permite simular cualquier día de febrero (o antes/después)
// para probar las animaciones. La elección queda guardada en el navegador.
// Para sacarlo: poner MODO_PRUEBA = false (o borrar esta sección entera, el bloque "PRUEBA"
// de index.html y el de style.css). El resto de la página no depende de esta sección.
// ============================================

const MODO_PRUEBA = true;
const CLAVE_PRUEBA = "calendario-prueba-dia";

function leerDiaPrueba() {
    return leerAlmacen(CLAVE_PRUEBA) || "";
}

// Fecha simulada según lo elegido ("" = fecha real)
function fechaDePrueba() {
    if (!MODO_PRUEBA) return null;
    const valor = leerDiaPrueba();
    if (valor === "antes") return new Date(ANIO_CALENDARIO, MES_CALENDARIO, 1 - 5, 12);    // 5 días antes del 1
    if (valor === "despues") return new Date(ANIO_CALENDARIO, MES_CALENDARIO + 1, 3, 12);  // 3 de marzo
    const dia = parseInt(valor, 10);
    if (dia >= 1 && dia <= DIAS_DEL_MES) return new Date(ANIO_CALENDARIO, MES_CALENDARIO, dia, 12);
    return null;
}

function configurarPrueba() {
    const contenedor = $("prueba");
    if (!contenedor) return;
    if (!MODO_PRUEBA) {
        contenedor.remove();
        return;
    }
    const boton = $("prueba-boton");
    const panel = $("prueba-panel");
    const selector = $("prueba-dia");

    // Opciones: fecha real, antes de febrero, cada día y después de febrero
    const opciones = [["", "Fecha real"], ["antes", "Antes de febrero"]];
    for (let dia = 1; dia <= DIAS_DEL_MES; dia++) {
        opciones.push([String(dia), capitalizar(fechaLarga(dia)) + (dia === DIA_CUMPLE ? " · cumple" : "")]);
    }
    opciones.push(["despues", "Después de febrero"]);
    opciones.forEach(([valor, texto]) => {
        const opcion = document.createElement("option");
        opcion.value = valor;
        opcion.textContent = texto;
        selector.appendChild(opcion);
    });
    selector.value = leerDiaPrueba();
    if (selector.value !== leerDiaPrueba()) selector.value = "";
    actualizarEtiquetaPrueba();

    // Abrir y cerrar el panel (también se cierra tocando afuera)
    const cerrarPanel = () => {
        panel.hidden = true;
        boton.setAttribute("aria-expanded", "false");
    };
    boton.addEventListener("click", () => {
        const abrir = panel.hidden;
        panel.classList.remove("ya-entro"); // Así vuelve a entrar con su animación
        panel.hidden = !abrir;
        boton.setAttribute("aria-expanded", String(abrir));
    });
    document.addEventListener("click", (evento) => {
        if (!panel.hidden && !contenedor.contains(evento.target)) cerrarPanel();
    });

    // Elegir un día: el calendario se actualiza al instante
    selector.addEventListener("change", () => {
        if (selector.value) guardarAlmacen(CLAVE_PRUEBA, selector.value);
        else borrarAlmacen(CLAVE_PRUEBA);
        actualizarEtiquetaPrueba();
        actualizarCalendario(true);
    });

    // Cerrar todos los regalos: para volver a ver las animaciones de apertura
    // (también vuelven a cerrarse los sobres, así se ve otra vez cómo se rompe el lacre)
    $("prueba-cerrar-regalos").addEventListener("click", () => {
        abiertos.clear();
        guardarAbiertos();
        cartasAbiertas.clear();
        borrarAlmacen(CLAVE_CARTAS);
        actualizarCalendario(true);
        mostrarAviso("Se cerraron todos los regalos", "undo");
    });

    // Reiniciar todo: borra contraseña, regalos abiertos y cartas abiertas y recarga (vuelve la bienvenida)
    $("prueba-reiniciar").addEventListener("click", () => {
        borrarAlmacen(CLAVE_ACCESO);
        borrarAlmacen(CLAVE_ABIERTOS);
        borrarAlmacen(CLAVE_CARTAS);
        location.reload();
    });
}

// Texto del botón de prueba: "Hoy: Real", "Hoy: 18/02", etc.
function actualizarEtiquetaPrueba() {
    const valor = leerDiaPrueba();
    let texto = "Real";
    if (valor === "antes") texto = "Antes";
    else if (valor === "despues") texto = "Después";
    else if (valor) texto = `${dosCifras(valor)}/${dosCifras(MES_CALENDARIO + 1)}`;
    $("prueba-etiqueta").textContent = `Hoy: ${texto}`;
}
