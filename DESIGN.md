---
name: Nelly's Makeup & Nails
description: Carta de servicios de salón en crema, nude y negro cálido, con un vino de esmalte (Rouge Noir) donde hay que tocar.
colors:
  carbon: "#15110f"
  carbon-alto: "#241d1a"
  marfil: "#faf6f1"
  marfil-claro: "#fdfaf6"
  hueso: "#e8d9cc"
  tinta: "#6b5b52"
  tinta-clara: "#c2b4aa"
  vino: "#6b1e2e"
  vino-hondo: "#561724"
  nude: "#d8b9a6"
  nude-claro: "#e6cdbd"
typography:
  display:
    fontFamily: "'Noto Serif Display Variable', 'Noto Serif Display', Didot, Georgia, serif"
    fontSize: "clamp(3.8rem, 6.6vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "'Noto Serif Display Variable', 'Noto Serif Display', Didot, Georgia, serif"
    fontSize: "clamp(2.5rem, 10vw, 5rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  title:
    fontFamily: "'Noto Serif Display Variable', 'Noto Serif Display', Didot, Georgia, serif"
    fontSize: "2.4rem"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Jost Variable', 'Jost', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  item:
    fontFamily: "'Jost Variable', 'Jost', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 500
    lineHeight: 1.25
  label:
    fontFamily: "'Jost Variable', 'Jost', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 500
    letterSpacing: "0.18em"
  button:
    fontFamily: "'Jost Variable', 'Jost', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    letterSpacing: "0.06em"
rounded:
  marco: "1rem"
  base: "0.375rem"
  marcador: "0.25rem"
  pastilla: "999px"
spacing:
  gutter-movil: "16px"
  gutter-tablet: "32px"
  gutter-escritorio: "48px"
  renglon: "16px"
  seccion-movil: "64px"
  seccion-escritorio: "112px"
  contenedor: "80rem"
components:
  boton-principal:
    backgroundColor: "{colors.vino}"
    textColor: "{colors.marfil}"
    typography: "{typography.button}"
    rounded: "{rounded.pastilla}"
    padding: "12px 24px"
    height: "48px"
  boton-principal-hover:
    backgroundColor: "{colors.vino-hondo}"
    textColor: "{colors.marfil}"
  boton-principal-sobre-carbon:
    backgroundColor: "{colors.nude}"
    textColor: "{colors.carbon}"
    typography: "{typography.button}"
    rounded: "{rounded.pastilla}"
    padding: "12px 24px"
    height: "48px"
  boton-principal-sobre-carbon-hover:
    backgroundColor: "{colors.nude-claro}"
    textColor: "{colors.carbon}"
  boton-grande:
    backgroundColor: "{colors.vino}"
    textColor: "{colors.marfil}"
    rounded: "{rounded.pastilla}"
    padding: "12px 28px"
    height: "56px"
  boton-linea:
    backgroundColor: "transparent"
    textColor: "{colors.carbon}"
    typography: "{typography.button}"
    rounded: "{rounded.pastilla}"
    padding: "8px 17.6px"
    height: "44px"
  boton-linea-hover:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.marfil}"
  boton-linea-clara:
    backgroundColor: "transparent"
    textColor: "{colors.marfil}"
    rounded: "{rounded.pastilla}"
    height: "48px"
  boton-linea-clara-hover:
    backgroundColor: "{colors.marfil}"
    textColor: "{colors.carbon}"
  invitacion:
    backgroundColor: "{colors.marfil-claro}"
    textColor: "{colors.carbon}"
    padding: "10px"
  filtro-pastilla:
    backgroundColor: "{colors.vino}"
    textColor: "{colors.marfil}"
    rounded: "{rounded.pastilla}"
    padding: "0 12px"
    height: "44px"
  miniatura:
    backgroundColor: "{colors.marfil}"
    rounded: "{rounded.marco}"
  visor:
    backgroundColor: "rgb(21 17 15 / 0.96)"
    textColor: "{colors.marfil}"
  visor-boton:
    backgroundColor: "rgb(21 17 15 / 0.55)"
    textColor: "{colors.marfil}"
    rounded: "{rounded.pastilla}"
    height: "48px"
    width: "48px"
  visor-boton-hover:
    backgroundColor: "{colors.nude}"
    textColor: "{colors.carbon}"
  dato-pendiente:
    textColor: "{colors.vino}"
    rounded: "{rounded.marcador}"
    padding: "0 0.35em"
---

# Design System: Nelly's Makeup & Nails

## Overview

**Creative North Star: "El Tocador"**

El sitio se comporta como el tocador de un salón profesional: una carta de servicios impresa, con renglones, puntos guía y precios "desde $", colocada sobre superficies de crema (marfil), nude rosado (hueso) y negro cálido (carbón) que se alternan en bandas a todo el ancho. La elegancia viene de la tipografía (un Noto Serif Display de alto contraste en peso 500, con trazos finos que aún se leen) y de la contención: casi todo es neutro cálido, y el único color con voz es un vino de esmalte, Rouge Noir, que sobre los fondos oscuros cede su lugar a un nude. Ese par marca exactamente lo que se puede tocar.

La densidad es de carta, no de tablero: titulares grandes, aire generoso entre secciones y listas de renglones finos separados por líneas de 1 px. La portada abre a sangre: una foto de la maquillista aplicando labial ocupa la parte de arriba en celular y la mitad derecha, de orilla a orilla, en escritorio, y se funde en negro hacia el titular, con un tratamiento de película (menos saturación, tono cálido, velo vino y grano fino). El cierre repite la idea en duotono vino, también a sangre. Fuera de esas dos bandas, toda foto vive en un marco de esquinas suaves (radio de 1rem), el mismo en la carta de servicios, la galería y el mapa. Las fotos de trabajos reales de la carta y la galería se abren en grande en un visor oscuro.

El sistema rechaza explícitamente la plantilla de belleza de tarjetas iguales con ícono, título y texto, el dorado de lujo genérico y el rosa chillón. El movimiento es escaso y con intención: una sola entrada orquestada en la portada y la pastilla vino que se desliza entre filtros de la galería.

**Key Characteristics:**
- Bandas completas de crema, nude rosado, negro y vino; sin tarjetas flotando sobre fondo y sin sombras de tarjeta.
- Un solo color de acción, vino sobre claro y nude sobre oscuro, reservado para acciones, estado activo, selección, foco y datos pendientes; nada decorativo lleva ese color.
- Noto Serif Display en peso 500 para títulos; Jost para todo lo demás.
- Portada (película con grano) y cierre (duotono vino) con foto a sangre; todas las demás fotos en marco de esquinas suaves (1rem).
- Renglones de carta con línea de 1 px al 15% de carbón y precios en numerales tabulares.
- Todo dato faltante se ve como marcador punteado, nunca se disimula.

## Colors

La paleta Rouge Noir: negro cálido, crema y nude dominan por regiones, con un vino de esmalte como única voz de color.

### Primary
- **Vino** (vino, Rouge Noir): relleno de las acciones sobre fondos claros (texto crema encima, 11:1), pastilla activa de los filtros, botón flotante, anillo de foco sobre claro, enlaces como "Cómo llegar", marcadores pendientes sobre claro y banda del cierre. Dentro de la tarjeta de invitación, aun sobre la banda oscura, la acción vuelve a ser vino.
- **Vino Hondo** (vino-hondo): hover del vino.
- **Nude** (nude): la acción sobre fondos oscuros (texto carbón encima, 10:1): botones dentro de `.sobre-carbon`, anillo de foco, selección de texto, hover de la navegación y de los enlaces del pie y marcadores pendientes sobre oscuro.
- **Nude Claro** (nude-claro): hover del nude.

### Neutral
- **Carbón** (carbon): negro cálido; texto principal sobre claro y fondo de las bandas oscuras (portada, eventos, pie).
- **Carbón Alto** (carbon-alto): carbón un punto más alto, definido en el tema; hoy sin uso en la página.
- **Marfil** (marfil): crema; fondo base del cuerpo y de las bandas claras (Servicios, Visítanos), y texto sobre carbón y vino.
- **Marfil Claro** (marfil-claro): papel de las tarjetas de invitación y fondo del riel de filtros.
- **Hueso** (hueso): nude rosado. Como banda aparece solo en la galería, para separarla de Visítanos; fuera de ella solo rellena los marcos de foto de la carta y el mapa mientras cargan. Dentro de la banda hueso, los marcos de la galería van en marfil.
- **Tinta** (tinta): taupe; texto secundario sobre claro (6.0:1), íconos de Visítanos, destellos de la galería y barra de desplazamiento.
- **Tinta Clara** (tinta-clara): texto secundario sobre carbón (9:1), incluida la palabra en cursiva de un titular oscuro ("evento").

### Named Rules
**The Una Sola Gota Rule.** El vino (y su par nude sobre oscuro) es el único color de acción y solo aparece donde hay una acción, un estado activo, la selección o el foco, o un dato pendiente; la única excepción de superficie es la banda del cierre. Si algo es vino o nude y no se puede tocar ni falta llenarlo, está mal: íconos, ornamentos, divisores y palabras enfatizadas van en tinta, tinta clara o carbón.

**The Vino y Nude Rule.** Elige el tono de la acción por el fondo: vino con texto crema sobre claro, nude con texto carbón sobre carbón o vino (`.sobre-carbon`), y de vuelta vino dentro de una superficie clara anidada en lo oscuro (`.sobre-carbon .sobre-claro`, la invitación). El foco y los marcadores pendientes siguen la misma regla. Nunca vino sobre carbón ni nude sobre crema.

**The Bandas Completas Rule.** Claro y oscuro se alternan por secciones completas a todo el ancho; un tono de fondo no se mezcla con otro dentro de la misma banda salvo en la tarjeta de invitación. El orden es fijo: portada carbón, servicios marfil, eventos carbón, galería hueso, visítanos marfil, cierre vino, pie carbón. Hueso es banda solo en la galería y vino solo en el cierre.

## Typography

**Display Font:** Noto Serif Display Variable (ejes wght y cursiva; con Noto Serif Display, Didot, Georgia, serif)
**Body Font:** Jost Variable (con ui-sans-serif, system-ui)

**Character:** Un serif de display de alto contraste, de corte didone, en peso 500 y sin ajuste óptico: conserva la elegancia del Bodoni anterior pero con trazos finos lo bastante gruesos para leerse en celular. Frente a él, una geométrica limpia y cálida. El contraste entre ambos es todo el lujo; no hacen falta pesos fuertes.

### Hierarchy
- **Display** (500, clamp(2.8rem, 12.5vw, 3.6rem) con 0.98 en celular y clamp(3.8rem, 6.6vw, 6rem) con 0.95 en escritorio): solo el titular de la portada y el cierre.
- **Headline** (500, clamp(2.5rem, 10vw, 5rem), 1.02): títulos de sección. La palabra clave puede ir en cursiva, en tinta-clara sobre carbón; nunca en el color de acción.
- **Title** (500, 2rem a 2.4rem, 1.02): categorías de la carta de servicios. Los nombres de paquete usan la cursiva (como la palabra "evento"), más grandes (clamp(3rem, 13vw, 4.2rem), interlineado 1), con tope de 3.3rem desde lg para caber en la columna de tres.
- **Item** (Jost 500, 1.05rem, 1.25): nombre de cada servicio en el renglón; el precio va en Jost 400 a 0.95rem.
- **Body** (Jost 400, 1.0625rem, 1.6): párrafos, con medidas de 30 a 44ch.
- **Label** (Jost 500, 0.62rem a 0.78rem, 0.18em a 0.34em, mayúsculas): navegación, subnombre de la marca, pies de foto de la galería y del visor, línea bajo el nombre de un paquete.

### Named Rules
**The Serif Solo Habla en Grande Rule.** Noto Serif Display va únicamente en títulos (h1 a h3, marca y cierre), siempre en 500, recto o en cursiva. Nunca en párrafos, botones ni precios.

**The Precio en Columna Rule.** Todo precio y horario usa numerales tabulares y se escribe "desde $" seguido del valor.

## Layout

Celular primero, a 360 a 430 px. Contenedor de 80rem centrado con gutter de 16 px en celular, 32 px desde sm y 48 px desde lg. Las secciones respiran con 64 px de padding vertical en celular y 112 px en escritorio (las bandas oscuras, un poco más: 80 a 128 px).

Los encabezados de sección son de dos columnas en escritorio: título a la izquierda y párrafo de apoyo alineado al pie, a la derecha. La carta de servicios pasa de una columna (foto pequeña de 96 a 112 px junto a la categoría) a tres columnas en lg, con la foto a todo el ancho de la columna. Las invitaciones van en una columna y luego en tres, con la central elevada 32 px. La galería es de 2 columnas en celular, 3 desde md y 4 desde lg.

En celular, la navegación es una tira horizontal desplazable entre líneas de 1 px; en escritorio sube a la derecha de la marca. Un botón flotante de WhatsApp vive siempre en la esquina inferior derecha, respetando las áreas seguras.

## Elevation & Depth

El sistema es plano y se ordena por tono, no por sombra: las bandas de crema, nude rosado, negro y vino y las líneas de 1 px hacen todo el trabajo de jerarquía. El visor es la única capa superpuesta: un fondo de carbón al 96% a pantalla completa. La foto de ambiente detrás de Eventos (paleta.jpg, una paleta de sombras con brochas) va al 80% de opacidad sobre carbón, encuadrada en 50% 55%, bajo un degradado vertical de carbón al 90%, 55% y 90% para que la foto se lea sin competir con el texto; la foto de portada se funde en carbón hacia el titular. Las sombras existen solo en lo que se toca: los botones principales, la pastilla de filtros y el botón flotante.

### Shadow Vocabulary
- **Brillo de vino** (`box-shadow: 0 8px 20px -10px rgb(107 30 46 / 0.7)`): bajo el botón principal vino; crece a `0 12px 26px -12px rgb(107 30 46 / 0.85)` al pasar el cursor. La pastilla de filtros usa una versión corta (`0 4px 14px -6px rgb(107 30 46 / 0.6)`).
- **Sombra sobre oscuro** (`box-shadow: 0 8px 22px -12px rgb(0 0 0 / 0.6)`): bajo el botón principal nude dentro de `.sobre-carbon`.
- **Flotante** (`box-shadow: 0 10px 24px -8px rgb(21 17 15 / 0.55), 0 0 0 4px rgb(250 246 241 / 0.9)`): el botón flotante, con un anillo crema que lo separa de cualquier fondo.
- **Foto en el visor** (`box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.8)`): solo la foto abierta en grande, para despegarla del fondo oscuro.

### Named Rules
**The Sin Sombra de Tarjeta Rule.** Ningún contenedor lleva sombra, tampoco la invitación de evento: se separa del carbón por tono (marfil claro) y por su filete interior. La sombra pertenece solo a los botones principales, la pastilla de filtros, el flotante y la foto abierta en el visor.

## Shapes

Tres formas y nada más. El **marco suave** (rectángulo con radio de 1rem) enmarca toda fotografía, los espacios vacíos de la galería y el mapa; las únicas fotos sin marco son las de portada y cierre, que van a sangre. La **pastilla** (radio completo) es exclusiva de lo que se toca: botones, filtros y el flotante circular. Lo demás es **recto**: renglones, bandas, tarjetas de invitación (esquinas de 2 px) con un filete interior de 1 px a 10 px del borde. El ornamento propio es un rombo con dos líneas finas en carbón al 40%, usado como separador dentro de las invitaciones.

## Components

### Buttons
Táctiles; todos abren WhatsApp y todos llevan el ícono de WhatsApp a la izquierda. La variante por defecto de `BotonWhatsApp` es `principal`.
- **Shape:** pastilla completa (999px), mínimo 48 px de alto (44 px en la variante de línea).
- **Principal (boton-principal):** sobre claro, relleno vino y texto crema con brillo de vino; dentro de `.sobre-carbon`, relleno nude y texto carbón con sombra oscura; dentro de `.sobre-carbon .sobre-claro` (la invitación), de nuevo vino. Jost 500 en mayúsculas espaciadas, padding 12 px por 24 px.
- **Grande (boton-grande):** para la portada y el cierre (ambos sobre oscuro, así que en nude): 56 px de alto, 1.08rem, en tipo oración (sin mayúsculas, 0.01em) y sin cortar de línea, a todo el ancho en celular.
- **Hover / Focus / Active:** el vino pasa a vino-hondo y el nude a nude-claro, y el brillo crece (0.25 a 0.35 s con la curva de salida); al presionar escala a 0.98; el foco es un contorno de 2 px separado 3 px, vino sobre claro y nude sobre oscuro.
- **Línea (boton-linea):** contorno de 1 px en carbón al 75%, texto carbón; se rellena de carbón al pasar el cursor. Es el "Cotizar" de cada renglón.
- **Línea clara (boton-linea-clara):** contorno crema al 60% sobre carbón; se rellena de crema al pasar el cursor. Para las redes en el pie.

### Chips (filtros de galería)
- **Style:** riel en pastilla con borde de carbón al 20% y fondo marfil claro al 60%; opciones en Jost 500 de 0.88rem, 12 px a los lados (20 px desde sm), sin cortar de línea, mínimo 44 px de alto. En celular el riel se desplaza en horizontal.
- **State:** la opción activa no cambia de forma: una pastilla vino se desliza debajo de ella (0.5 s) y su texto pasa de carbón al 75% a crema. Las fotos que salen se desvanecen con un leve desenfoque y escala 0.96 antes de reacomodarse.
- **Categorías:** cada filtro corresponde a una carpeta de `src/assets/fotos/<categoría>/` (incluida "peinados"); la galería muestra todas las fotos reales, con marca de agua.

### Cards / Containers (invitación de evento)
- **Corner Style:** casi rectas (2 px).
- **Background:** marfil claro sobre la banda carbón, con 10 px de margen y un filete interior de 1 px al 20% de carbón.
- **Shadow Strategy:** ninguna; el contraste de tono con la banda carbón basta.
- **Internal Padding:** 40 px arriba, 24 a 32 px a los lados; contenido centrado: nombre en cursiva display, línea en rótulo, rombo en carbón al 40%, "Incluye", lista en tinta y botón principal vino a todo el ancho al pie. En lg la tarjeta central sube 32 px.

### Renglón de carta
- Primera línea, siempre en un solo renglón: nombre del servicio (Jost 500, nunca se corta), guía punteada (`.guia`, al 35% de carbón, mínimo 1.5rem) y "desde $" en tinta con numerales tabulares sin cortar. El botón de línea "Cotizar" depende del ancho de la columna: en celular (bajo sm) y en la carta de tres columnas (desde lg) baja a su propia línea, alineado a la derecha bajo el precio, con 10 px de separación; de sm a lg va en una segunda columna (`1fr auto`, 20 px de separación) junto al precio. Línea de 1 px al 15% de carbón arriba y abajo, 16 px de padding vertical.

### Marco de foto
- Contenedor `.marco` (radio de 1rem, overflow oculto), fondo hueso mientras carga (marfil dentro de la galería) y foto en `object-cover`. Se usa en toda foto salvo las de portada y cierre.
- En la carta (foto de cada categoría, elegida con `servicios[].foto` en `negocio.json`) y en la galería, el marco es un `<button>` que abre el visor (`cursor-zoom-in`); al pasar el cursor la foto se acerca a 1.04 en 0.7 s con la curva de salida.

### Miniatura de galería
- `<button class="miniatura marco">` en proporción 4:5, fondo marfil, con el mismo acercamiento a 1.04. Abajo a la derecha, una insignia de ampliar: círculo de 36 px en carbón al 55% con el ícono en crema. Debajo, el pie en rótulo de 0.66rem en tinta.

### Visor
- `<dialog>` nativo (`Visor.astro`) que abre cualquier elemento con `data-visor-src`; los que comparten `data-visor` forman un grupo que se recorre, contando solo los visibles, así que respeta el filtro activo de la galería.
- Fondo a pantalla completa en carbón al 96% (`rgb(21 17 15 / 0.96)`); la foto cabe en `max-height: calc(100svh - 9.5rem)` con radio de 0.75rem y la sombra del visor. Pie: rótulo en crema al 85% y contador tabular "n / N" en tinta-clara.
- Botones redondos de 48 px con borde de 1 px en crema al 35% y relleno carbón al 55%; al pasar el cursor, relleno nude con ícono carbón. Cerrar arriba a la derecha; anterior y siguiente en las esquinas de abajo en celular y centrados a los lados desde md. Todos respetan las áreas seguras.
- Se cierra con Esc o tocando fuera de la foto; se navega con las flechas del teclado o deslizando. Bloquea el desplazamiento de la página mientras está abierto. Entra con un fundido de 0.35 s (sin animación con movimiento reducido).

### Portada a sangre
- Sin marco. En celular, la foto (labial.jpg) ocupa arriba min(56svh, 34rem), con mínimo de 22rem, y se funde en carbón hacia abajo; el titular monta su borde inferior, y la marca y una pastilla de línea "Ver servicios" (borde crema al 40%, fondo carbón al 30%) van encima de la foto. En escritorio la foto ocupa el 60% derecho (62% desde lg) de orilla a orilla, con degradado a carbón hacia la izquierda y otro desde arriba bajo la navegación; el titular gigante en display queda a la izquierda.
- Tratamiento de película: la foto (`.foto-portada`) lleva `filter: saturate(0.6) sepia(0.32) contrast(1.14) brightness(0.9)`; encima, una capa vino al 30% con `mix-blend-mode: soft-light` y una capa `.grano` de ruido fractal (SVG en línea con feTurbulence) al 22% de opacidad con `mix-blend-mode: overlay`.
- Bajo el párrafo, una fila de especialidades (Uñas · Cejas · Pestañas · Maquillaje · Peinado) en rótulo de 0.68rem, crema al 85%, separadas por puntos de 4 px en crema al 40%.
- Entrada (`.revela-foto`): clip-path de `inset(0 0 100% 0)` a `inset(0 0 0 0)`, sin redondeo (1.3 s), mientras la foto se acerca de 1.12 a 1; el texto sube con desenfoque 0.35 s después. Es la única entrada orquestada del sitio y se desactiva con movimiento reducido.

### Cierre
- Banda vino al inicio del pie con foto a sangre (la mano con uñas y flor) en duotono vino: la foto (`.foto-cierre`) lleva `filter: grayscale(1) contrast(1.15) brightness(1.05)`, encima una capa vino con `mix-blend-mode: multiply` y un degradado vino para la lectura (hacia arriba en celular, hacia la derecha en escritorio). En escritorio la foto se espeja (`md:-scale-x-100`) para que la mano entre por la derecha, lejos del texto.
- Frase en display (máximo 12ch) y botón grande principal, en nude por estar dentro del pie oscuro. Debajo, el pie en carbón.

### Marcador pendiente
- Dato faltante de `negocio.json` mostrado entre corchetes, en Jost 500 al 82%, con borde punteado de 1 px y radio de 4 px, en vino sobre claro y nude sobre oscuro (vino otra vez dentro de la invitación). Los espacios vacíos de la galería (dos por categoría, solo cuando una categoría no tiene ninguna foto; `galeria.espaciosSiFaltanFotos`) son marcos marfil de 1rem con un contorno punteado interior y un ícono de destellos en tinta.

### Navigation
- Rótulos en Jost 500 mayúsculas muy espaciadas, crema al 85%; el hover pasa a nude. En celular, tira desplazable con objetivos de 44 px entre líneas de crema al 10%.

## Do's and Don'ts

### Do:
- **Do** enmarcar toda fotografía en el marco de esquinas suaves (`.marco`, border-radius 1rem), salvo las de portada y cierre, que van a sangre y siempre tratadas (película o duotono vino), nunca en color crudo.
- **Do** usar vino y nude solo para acciones, estado activo, selección, foco y datos pendientes (más la banda del cierre).
- **Do** poner texto crema sobre vino y texto carbón sobre nude, y elegir vino sobre claro y nude sobre oscuro.
- **Do** separar renglones y listas con líneas de 1 px al 15% de carbón en vez de tarjetas.
- **Do** escribir precios como "desde $" con numerales tabulares.
- **Do** mantener todo objetivo táctil en 44 px o más y respetar prefers-reduced-motion en toda animación.
- **Do** mostrar cualquier dato faltante como marcador punteado visible.

### Don't:
- **Don't** usar tarjetas iguales con ícono, título y texto para presentar servicios.
- **Don't** introducir dorado, metálicos, rosa brillante u otro acento además de vino y nude, ni usarlos en íconos, ornamentos, divisores o palabras enfatizadas.
- **Don't** poner vino sobre carbón ni nude sobre crema.
- **Don't** poner sombra a contenedores o tarjetas, incluida la invitación de evento.
- **Don't** usar el serif display en párrafos, botones o precios, ni en pesos distintos de 500; tampoco volver a un didone de trazos finos ilegibles.
- **Don't** poner fotos en esquinas rectas, círculos, arcos u otras formas; fuera de las fotos a sangre de portada y cierre, el marco de 1rem es el único.
- **Don't** usar vino u hueso como fondo fuera de su banda (cierre y galería); el velo vino de la portada es un tinte de la foto, no un fondo.
- **Don't** añadir más animaciones de entrada; la portada tiene la única.
