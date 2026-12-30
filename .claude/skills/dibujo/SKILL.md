---
name: dibujo
description: Recrear un sticker, emoji o imagen chica como si estuviera dibujado a mano sobre la hoja (SVG con trazo tembloroso, doble pasada de tinta y relleno de lápiz con grano), calcando la imagen original. Usar cuando el usuario pase stickers/imágenes para la carpeta "dibujos" y pida "dibujarlos a mano" o "recrearlos".
---

# Dibujo a mano (stickers de CalendarioRegalo)

Receta que dio el resultado **aprobado** en `dibujos/1.svg` (gatito) y `dibujos/2.svg` (carita amarilla). Abrí esos dos archivos como referencia: son la fuente de verdad del estilo.

## Qué pide el usuario

- Poner las imágenes adjuntas en `dibujos/` (antes `stickers/`) (originales como `NOMBRE.png`) y crear al lado `NOMBRE.svg`.
- Dibujar **solo la figura principal**, sin fondo (el SVG queda transparente: se va a ver sobre el papel crema de las cartas).
- **Con color**, trazos algo imprecisos, que parezca hecho a mano lo mejor posible.
- **Calcar la imagen original.** La 1.ª versión se reinterpretó libremente (cambié el gato a crema con cara cerrada, la carita a círculo perfecto) y el usuario la rechazó: *"rediseñalo completamente a base de la foto original, plasmá la foto original como si estuviera dibujada"*. No agregar, cerrar ni "embellecer" formas que la foto no tiene.
- Itera en rondas: hacerlo, mostrarlo renderizado y esperar ajustes.

## Pasos

1. **Copiar los originales** a `stickers/` (`prueba-N.png`, o el nombre que corresponda).
2. **Ampliar el original para verlo bien** (son ~85 px). Renderizar un HTML con la imagen a 720 px y `image-rendering:pixelated`, capturado con Edge headless (ver "Renderizar").
3. **Calcar en coordenadas del original ampliado**: usar el `viewBox` en esas unidades (≈ 720 de ancho; el gato `0 0 720 720`, la carita `-30 -30 780 800` porque la foto está recortada arriba y abajo). Anotar para cada elemento su centro y radios / puntos de la curva medidos sobre la imagen ampliada.
4. **Capas, de atrás hacia adelante**:
   1. Rellenos de color con el filtro `lapiz` (grano + temblor), **corridos ~6–8 unidades** del contorno (`transform="translate(6 8)"`), como cuando se pinta sin cuidado.
   2. Sombras con **rayado diagonal** (`<pattern>` de líneas redondeadas rotado ~38°) recortado con `clipPath` dentro de la figura.
   3. Cachetes y detalles de color (también con `lapiz`).
   4. Ojos / negros sólidos con el filtro `trazo` (sin grano: la tinta debe ser pareja), aro y brillos blancos encima.
   5. Contorno en **dos pasadas** con el filtro `trazo`: una gruesa y otra fina (~35 % del grosor), `opacity .7`, corrida unas unidades y girada <1° (`translate(7 -6) rotate(.8 cx cy)`). Es lo que da el aspecto de "repasado a lápiz".
5. **Renderizar, comparar con el original y corregir** (forma, proporciones, posición de cada detalle) hasta que se parezca.
6. Cuando el usuario diga que está bien, queda como referencia aprobada.

## Filtros (copiar tal cual; escala para viewBox ≈ 720)

Tiembla el trazo (`seed` distinto por sticker: 7 gato, 5 carita):

```xml
<filter id="trazo" x="-8%" y="-8%" width="116%" height="116%">
  <feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves="2" seed="7" result="ruido"/>
  <feDisplacementMap in="SourceGraphic" in2="ruido" scale="13" xChannelSelector="R" yChannelSelector="G"/>
</filter>
```

Lápiz de color: mismo temblor (`scale="14"`) + grano que deja ver el papel (`seed` de ruido: 11 gato, 9 carita; de grano: 4 gato, 2 carita):

```xml
<filter id="lapiz" x="-8%" y="-8%" width="116%" height="116%">
  <feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves="2" seed="11" result="ruido"/>
  <feDisplacementMap in="SourceGraphic" in2="ruido" scale="14" xChannelSelector="R" yChannelSelector="G" result="movido"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="2" seed="4" result="grano"/>
  <feColorMatrix in="grano" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 0 0 -0.35" result="granoAlfa"/>
  <feComposite in="movido" in2="granoAlfa" operator="in"/>
</filter>
```

Rayado de sombra (carita; el color es un naranja más oscuro que el relleno):

```xml
<pattern id="rayado" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
  <line x1="0" y1="0" x2="0" y2="22" stroke="#e8921a" stroke-width="8" stroke-linecap="round"/>
</pattern>
```

**Si el viewBox es de otro tamaño, escalar proporcionalmente** `baseFrequency` (0.009 ≈ 1 ondulación cada ~110 unidades), `scale` (13–14 ≈ 2 % del ancho), el grano (0.35) y los grosores. Una versión anterior con viewBox 200 usaba frecuencia 0.03, scale 4.5 y grano 0.9.

Reglas de los filtros: `x/y="-8%"` y `width/height="116%"` evitan que el temblor recorte los bordes; el `<feColorMatrix>` convierte el ruido en alfa (`2.4·R − 0.35`) y `feComposite operator="in"` deja huecos de papel dentro del color. **No usar grano en la tinta negra** (se ve gris y sucia: pasó en la v1).

## Grosores y colores

| Elemento | Valor |
|---|---|
| Tinta negra del gato (contorno) | `#0c0c10`, trazo 20 + pasada fina 7; `stroke-linecap/linejoin="round"` |
| Ojos del gato | `#0c0c10`, aro blanco `#ffffff`, cuadradito blanco `rx 6` |
| Rayitas de la frente (gato) | gris `#bdbdc4`, lápiz, finas arriba y más gruesas abajo |
| Cachetes del gato | `#f59ea8` |
| Relleno de la carita | `#ffe74c`, luz arriba `#fff96a`, sombra rayada `#e8921a` |
| Contorno de la carita | dorado `#c99a2a` trazo 13 + fino `#b67a14` trazo 5 `.7` |
| Cachetes de la carita | izq. grande `#f2a067`, der. chico `#f4a083` |
| Ojos de la carita | halo `#fff7cc` (`.85`), tinta `#18150f`, brillo grande `#e9e6d6`, cuadradito `#ffffff` |
| Boquita (carita) | marrón `#7a4708`, trazo 20 + fino 7 corrido |

Los colores de estos SVG van **dentro del archivo** (no en `:root`: una imagen no lee las variables de la página). Se mantienen fieles a la paleta de la imagen original; no inventar colores nuevos si el usuario no los pide (el gato original es blanco con línea negra, gris y rosa: quedó **sin relleno** para que se vea el papel).

## Cómo quedó cada sticker (coordenadas de referencia)

**Gatito (`viewBox 0 0 720 720`)**: contorno **abierto** (oreja izquierda → frente con muesca en V a x≈502 → oreja derecha, que termina en un puntito en (653,290)); no hay laterales ni mentón cerrado. Tres rayitas grises en x≈270/350/415, y 150–220. Ojos: elipses negras rx≈112 ry≈100–104 en (190,388) rotada 15° y (530,408) rotada −12°; aro blanco en (165,352) y (522,362); cuadradito blanco en (226,446) y (508,456). Cachetes rosas en (82,466) y (632,490). Líneas de mejilla desde (106,488) y (602,500) hacia el **babero** en zigzag de abajo (puntos entre (207,556) y (450,580), fondo en y≈674) con tres rayitas internas.

**Carita (`viewBox -30 -30 780 800`)**: óvalo centrado en (358,372) con rx≈350 ry≈365, un poco desparejo. Ojo izquierdo más alto (centro (202,284)), el derecho más bajo (centro (510,404)), ambos ≈ rx 92–96 / ry 98, con halo claro, brillo grisáceo arriba a la izquierda y cuadradito blanco abajo a la derecha. Cachete naranja grande a la izquierda (110,470), rosado chico a la derecha (500,568). Boquita en **U** marrón entre x 240 y 356, fondo en y≈648. Sombra rayada abajo y en el borde derecho; luz clara arriba a la izquierda.

## Renderizar para revisar (Windows)

Hacer un HTML temporal en el directorio scratchpad con los SVG sobre fondo crema (`#f6ecd6`, el papel de las cartas), `<img src="file:///...">`, y capturar con Edge headless (PowerShell):

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --allow-file-access-from-files --screenshot="$t\vista.png" --window-size=830,420 "file:///$($t -replace '\\','/')/vista.html"
```

Después abrir la captura con Read y comparar contra el original ampliado. (Con bash, Edge no genera la captura: usar PowerShell.)

## Cosas a evitar

- Reinterpretar o "mejorar" la figura (cerrar contornos abiertos, redondear, añadir relleno o cuerpo que no existen).
- Fondo en el SVG.
- Grano sobre la tinta negra de los ojos/líneas.
- Trazos perfectamente paralelos o rectos: siempre filtro `trazo` + doble pasada.
- Conectar un dibujo a una carta sin que el usuario lo pida (se hace con la sección `# DIBUJO` del `dias/NN/carta.md`).
