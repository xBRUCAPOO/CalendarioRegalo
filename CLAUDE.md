# CalendarioRegalo

Calendario de adviento de **febrero 2027**: regalo del usuario (Bruu) para su novia (cumple el 18/2). Cada día tiene una carta y/o fotos. Clona la estética del proyecto anterior "Para Mi Picas" (estilo Duolingo, noche estrellada azul). Es una web estática pensada para un **Samsung Galaxy A56** (viewport ~412 px; alto visible ~780 en Chrome y ~740 en Samsung Internet): probar cada cambio en 412×780 y 412×740.

El usuario habla en español rioplatense: responder y comentar el código en ese idioma.

## Archivos

| Ruta | Qué es |
|---|---|
| `index.html` | Estructura; footer con versión y fecha; `?v=N` de CSS y JS |
| `style.css` | Todos los estilos; variables en `:root` |
| `script.js` | Toda la lógica; constantes de configuración arriba |
| `dias/01`…`dias/28` | **Fuente del contenido**: `carta.md`, fotos + su `.md` (mismo nombre), `mensaje.md` |
| `prueba/` | La carta y la foto de prueba que muestran los días vacíos |
| `herramienta/armar.js` | Junta `dias/` en `contenido.js` (lo corre `armar.bat`); guía en `README.md` |
| `contenido.js`, `generado/` | **Generados**, no editar (datos de cada día y fotos achicadas) |
| `respaldo/` | Los `.json` viejos de las cartas Infiel y Perdón (la página no los usa) |
| `compartir/` | Imagen de la vista previa al compartir por WhatsApp: `vista-previa.html` (diseño) → `vista-previa.jpg` (1200×630, la que usan las metaetiquetas `og:` de `index.html`) |
| `dibujos/` | Dibujos a mano en SVG (antes `stickers/`; ver más abajo y la skill `dibujo`) |
| `favicon.svg` | Ícono |

## Reglas fijas del usuario (obligatorias en todo cambio de código web)

1. Cada cambio lleva un **comentario** que diga qué hace y para qué sirve (español rioplatense).
2. **Todos los colores** son variables del `:root` del CSS (el JS las lee con `leerVariable()` / `getComputedStyle`).
3. **Todas las tipografías** son de Google Fonts y variables del `:root`.
4. **Todos los íconos** son Material Symbols Rounded de Google Fonts, pedidos con `icon_names` **en orden alfabético** (ver el `<link>` de `index.html`).
5. Al modificar `index.html`: **subir la versión y poner la fecha del día en el footer** (`<span>vX.Y</span>` y `<time datetime>`), y subir el `?v=` de CSS y JS.
6. Excepción: los SVG de `stickers/` son imágenes sueltas y no pueden leer el `:root`; sus colores van dentro del archivo.

## Decisiones de diseño ya tomadas (no re-discutir)

- Grilla de 7 columnas (L a D); 1/2/2027 cae lunes → 4 filas. Días pasados sin abrir se pueden abrir; los futuros están bloqueados. El cuadradito del día **no** se da vuelta al desbloquearlo.
- Ventana de bienvenida + contraseña `7355608` solo la primera vez. El 18/2 tiene animación especial de cumpleaños. El selector de "día de prueba" (arriba a la derecha) se borra en el producto final.
- Fuentes: interfaz con Playwrite ID (títulos), IBM Plex Mono (texto), Share Tech Mono (detalles). **Playpen Sans (`--fuente-escrita`) solo para lo escrito a mano** (cartas y textos de las fotos).
- **Fotos**: marco tipo polaroid crema (título y fecha abajo, sin cinta rosa). Sin botón "Voltear": tocar el marco blanco la da vuelta (atrás va "Descripción"); tocar la foto la abre sola en grande. Varias en un día → carrusel horizontal liviano (flechas con animación propia).
- **Carta**: sobre con lacre; se abre **solo tocando el sello** (tocar otra parte lo hace saltar); el sello se parte en pedazos que caen y luego el sobre abre la solapa. Solo la primera vez: después queda abierto (localStorage `calendario-cartas-abiertas`) y la carta solo sale y se despliega. Etiquetas: "Tocá el sello para abrirla" / "Volver a leer". Sobrecito rojo en el calendario para cartas sin leer. Se cierra tocando afuera (sin botón; texto "Tocá afuera para cerrar" al final, debajo de la firma) y vuelve a doblarse al sobre.
- Cartas largas: la hoja mide lo que necesita el texto y se desliza la carta entera (capa `#carta`), como un Word; los dobleces se repiten.
- Formato de cartas con marcas tipo Markdown/Discord: `**negrita**`, `*cursiva*`, `__subrayado__`, `~~tachado~~`, `==remarcado==`, `# títulos`, `- listas`, `> citas`, `---`. La firma es siempre `FIRMA_CARTA` ("Siempre tuyo:\nBruu"), no va en el `.json`, y queda fija abajo a la derecha.
- Pista de deslizar en celular (solo sin flechas, solo la 1.ª vez que se abre el día) y vibración en Android (lacre y voltear foto). **Rechazó**: pasar fotos estando ampliadas y levantar la carta con el mouse en la compu.
- Latido del sello entre meneos: lo agregué sin que lo pidiera; si no le gusta, sacarlo.
- Ojo con Playwrite ID: sus letras se salen del renglón (~.25em arriba, ~.75em abajo con "¡", "g", "p").

## Flujo para agregar contenido

- El usuario escribe `.md` y los deja en `dias/NN/` junto con las fotos; después corre `armar.bat` (o `node herramienta/armar.js`). No se edita `script.js`, `contenido.js` ni ningún `.json`.
- **El texto se muestra tal cual** (pedido del usuario): un renglón = un renglón, renglones vacíos, sangrías, espacios, puntos y errores de ortografía incluidos. No "arreglar" sus `.md`.
- Secciones: `# TITULO`, `# DESCRIPCION` (cartas y fotos), `# DIBUJO` (cartas), `# FECHA` y `# ALT` (fotos).
- La herramienta sube sola la versión y la fecha del footer cuando cambia `contenido.js`; si se cambia código, además subir a mano el `?v=` de CSS y JS.
- Las cartas y fotos reales son las de `dias/01`, `02`, `14` y `28`; el resto muestra `prueba/`. Antes de entregar: `RELLENAR_DIAS_VACIOS = false` (armar.js) y `MODO_PRUEBA = false` (script.js).

## Estado conocido

- Versión del footer: **v1.12** (30/12/2026): contenido por carpetas `.md` + `armar.bat`.
- El dibujo de una carta (`# DIBUJO`) se muestra centrado debajo del texto y arriba de la firma (`.carta-dibujo`, se precarga con `precargarDibujo()` antes de medir el papel). `dias/14` (Infiel) usa `dibujos/1.svg`.

## Dibujos a mano (carpeta `dibujos/`, antes `stickers/`)

El usuario pasa imágenes chicas (~85 px, pixeladas) de stickers y quiere **recrearlos como si estuvieran dibujados a mano sobre la hoja de la carta**: solo la figura principal (sin fondo), con color, trazo impreciso y **calcando la forma de la imagen original**, no reinterpretándola.

- `dibujos/1.svg` (gatito blanco de línea negra) y `dibujos/2.svg` (carita amarilla con cachetes): versiones dibujadas a mano, **aprobadas por el usuario** ("perfecto"). Son la referencia canónica del estilo: abrirlas y copiar sus `<filter>` y su estructura.
- **Receta completa y reglas para repetirlo con stickers nuevos: skill `dibujo`** (`.claude/skills/dibujo/SKILL.md`). Usarla siempre que haya que recrear un sticker o dibujo.
- Uso: `1.svg` ya está en la carta Infiel (`# DIBUJO` de `dias/14/carta.md`). Los PNG originales ya no están en el repo.
- La primera versión (reinterpretación libre: gato crema con cara cerrada, carita redonda perfecta) fue **rechazada**: "rediseñalo completamente a base de la foto original".

## Vista previa al compartir (WhatsApp)

- Metaetiquetas `og:` en el `<head>` de `index.html`; sitio publicado en GitHub Pages: `https://xbrucapoo.github.io/CalendarioRegalo/` (el `og:image` necesita URL absoluta y JPG/PNG, no SVG; WhatsApp prefiere <300 KB).
- Para rehacer la imagen: editar `compartir/vista-previa.html` (usa los colores/fuentes del calendario, el gatito `dibujos/1.svg`, estrellas con semilla fija) y capturarla con Edge headless en PowerShell (`--headless=new --force-device-scale-factor=1 --virtual-time-budget=10000 --window-size=1200,630 --screenshot=...png`), luego pasarla a JPG calidad ~88. Si cambia la imagen, agregar `?v=2` a la URL del `og:image` (WhatsApp cachea).
- Título de la vista previa: "Para Melany ♠️".
