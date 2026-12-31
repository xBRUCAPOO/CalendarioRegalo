# Cómo cargar cartas y fotos

No hace falta tocar código: cada día tiene su carpeta, dejás los archivos adentro y hacés doble clic en `armar.bat`.

## En 3 pasos

1. Poné la carta y las fotos en la carpeta del día, dentro de `dias` (el 5 de febrero es `dias/05`).
2. Doble clic en **`armar.bat`**. Leé lo que dice la ventana negra.
3. Doble clic en `index.html` para verlo. Con el botón dorado de arriba a la derecha elegís qué día es "hoy".

Cada vez que cambies algo en `dias` o en `prueba`, volvé a correr `armar.bat`.

## Qué va en la carpeta de un día

```
dias/05/
├── carta.md        ← la carta (tiene que llamarse así)
├── playa.jpg       ← una foto
├── playa.md        ← su título y descripción (mismo nombre que la foto)
├── cena.jpg        ← otra foto
├── cena.md
└── mensaje.md      ← opcional
```

Todo es opcional: un día puede tener solo carta, solo fotos o las dos cosas. Las fotos salen en orden de nombre (`1.jpg`, `2.jpg`, `10.jpg`), y la carta siempre va primera.

## La carta (`carta.md`)

```
# TITULO
El título de la carta

# DESCRIPCION
Acá va toda la carta.
    Este renglón tiene sangría.

Este va después de un renglón vacío.
```

La firma ("Siempre tuyo: Bruu") se pone sola: no la escribas.

## La foto (`nombre-de-la-foto.md`)

```
# TITULO
El título que va abajo de la foto

# FECHA
3 jul 2026

# DESCRIPCION
Lo que se lee al darla vuelta.
```

- `# FECHA` es opcional y es texto libre.
- También podés agregar `# ALT` con una frase que diga qué se ve (la leen los lectores de pantalla).
- Fotos: `.jpg`, `.png`, `.webp`, `.gif` o `.svg`. Las `.heic` no: exportalas como `.jpg`.

## Lo que escribís es lo que se ve

Vale para las cartas y para los títulos y descripciones de las fotos.

- Un renglón del archivo es un renglón en la pantalla.
- Un renglón vacío deja un renglón en blanco; dos, dejan dos.
- Las sangrías (con espacios o con Tab) y los espacios de más se respetan.
- Los puntos, puntos suspensivos, comillas y emojis salen igual.
- Los errores de ortografía también: no se corrige nada.

Los renglones vacíos del **principio y del final** de cada sección no cuentan.

### Formato (opcional)

| Escribís | Se ve |
|---|---|
| `**texto**` | negrita |
| `*texto*` | cursiva |
| `__texto__` | subrayado |
| `~~texto~~` | tachado |
| `==texto==` | remarcado |
| `# Título`, `## Título`, `### Título` | título grande, mediano, chico |
| `- punto` o `* punto` | lista con puntitos |
| `1. paso` | lista numerada (sale el número que pongas) |
| `> frase` | cita con una rayita al costado |
| `---` | línea separadora |
| `-> texto <-` | centrado |
| `-> texto ->` | a la derecha |
| `<- texto ->` | justificado |

- Negrita, cursiva, etc. se abren y se cierran **en el mismo renglón**.
- Para que un símbolo salga tal cual, ponele `\` adelante: `\- esto no es una lista`, `\*así\*`.

## Extras

**Un dibujo al final de la carta.** Agregá esto en `carta.md`, antes de `# DESCRIPCION`:

```
# DIBUJO
1.svg
```

Lo busca primero en la carpeta del día y después en `dibujos`.

**Mensaje del día.** Lo que escribas en `mensaje.md` aparece debajo de "¡Regalo del día 5!", en lugar de la ayuda automática.

## Qué hace `armar.bat`

- Junta todo en `contenido.js`, que es lo que lee la página. No lo edites a mano.
- Achica las fotos de más de 400 KB (la copia queda en `generado`; **tu original no se toca**).
- Sube la versión y la fecha del pie de la página si algo cambió.
- Te muestra qué días tienen contenido y cuáles faltan, y qué hacer después.
- En la ventana, `( ✓ )` en **verde** es lo que está listo, `( X )` en **rojo** lo que falta o está mal, y `( ! )` en **amarillo** lo que conviene mirar.
- Si algo está mal **no cambia nada** hasta que lo corrijas. Lo marcado con `( ! )` no frena el armado.

Necesita [Node.js](https://nodejs.org) instalado (ya lo tenés).

## La carta y la foto de prueba

Los días vacíos muestran lo que hay en la carpeta `prueba`. La carta de ahí usa todos los formatos, así que sirve de ejemplo.

## Antes de regalarlo

1. En `herramienta/armar.js`: `RELLENAR_DIAS_VACIOS = false` y corré `armar.bat`. Confirmá que no falte ningún día.
2. En `script.js`: `MODO_PRUEBA = false` (saca el botón dorado).

## Publicar

`armar.bat` solo cambia archivos en tu compu. Para que se vea en el celu hay que subirlo a GitHub:

```
git add -A
git commit -m "Nuevas cartas"
git push
```

Ojo: si el repositorio es público, quien lo encuentre puede leer las cartas y ver las fotos, también las de días que todavía no llegaron. La contraseña de la página no protege los archivos.

## Problemas comunes

| Pasa esto | Solución |
|---|---|
| "no está guardado en UTF-8" | En el Bloc de notas: Guardar como → Codificación: UTF-8 |
| "no sé qué hacer con este archivo" | Las cartas son `.md`, no `.docx` ni `.txt` |
| El Bloc de notas guardó `carta.md.txt` | En el Explorador: Ver → Mostrar → Extensiones de nombre de archivo, y borrá el `.txt` |
| "no hay una foto que se llame igual" | El `.md` de una foto se llama igual que la foto |
| Cambié algo y no se ve | Corré `armar.bat` y recargá la página |
