---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Landing — Nelly's Makeup & Nails

Scope: landing page de una sola página (`src/pages/index.astro`). Modo: **Persuade**.
Audiencia: mujeres de Huitzuco y alrededores, 90% en celular, llegan desde Facebook/WhatsApp.
Acción: abrir WhatsApp con un mensaje prellenado (cita, cotizar un servicio o cotizar un evento).
Prueba: fotos de trabajos reales (pendientes; galería con espacios listos) y precios "desde $[PRECIO]".
Restricciones: contenido en `src/data/negocio.json`; marcadores visibles para todo dato faltante; noindex; botones de al menos 44 px; crédito a Kódex Studio en el pie.
Momento memorable: los paquetes de evento como tarjetas de invitación sobre carbón.
Pendiente: datos reales (WhatsApp, precios, paquetes, horario, ubicación, domicilio, Facebook) y fotos.

## Direction contract

THESIS: El salón como tocador: una carta de servicios de salón profesional, con precios en renglón y puntos guía, más un "esmalte" rosa que solo aparece donde hay que tocar. Rechaza la plantilla de belleza de tarjetas iguales con ícono, título y texto, y el dorado de lujo genérico.

OWN-WORLD: Paleta Rouge Noir por regiones completas: negro cálido #15110F (portada, eventos, pie), crema #FAF6F1 (servicios, visítanos), nude rosado #E8D9CC (galería) y vino #6B1E2E (banda de cierre con duotono de la foto de uñas). Acción: vino con texto crema sobre claro, nude #D8B9A6 con texto negro sobre oscuro; nada de rosa brillante. Display Noto Serif Display peso 500 (más legible que el Bodoni inicial), texto Jost. Fotos en rectángulos de esquinas suaves (1rem), salvo la portada (a sangre, filtro de película) y el cierre (duotono vino). Renglones de carta con guía punteada y "desde $" tabular. Bordes de 1 px al 15%; sin sombras de tarjeta.

STORY: Ve el nombre y a una profesional maquillando a una clienta y entiende "salón de uñas y maquillaje en Huitzuco". Recorre la carta de servicios, se detiene en los tres paquetes de evento (invitaciones) y ve la galería. Toca "Cotizar" y llega a WhatsApp con el mensaje ya escrito. Horario y mapa resuelven el "¿dónde y cuándo?".

FIRST VIEWPORT: Celular a 390 px: foto labial.jpg a sangre (~56% del alto; maquillista aplicando labial, uñas y pestañas en cuadro) que se funde en negro humo; marca "Nelly's" y pastilla "Ver servicios" sobre la foto; el titular "Uñas, cejas y maquillaje en Huitzuco" monta el borde inferior de la foto, luego la frase, la línea de especialidades y el CTA rosa a todo el ancho, completo en la primera pantalla. Escritorio: la foto ocupa el 60% derecho de orilla a orilla y se funde hacia la izquierda; titular gigante a la izquierda sobre negro humo.

FORM: seed: none (pinned) — "paleta-principal: usa esa paleta como principal del sitio por ahora"; "referencia-diseño: úsala como referencia de la landing page"; "referencia-secciones: úsala como referencia de las secciones"; "Estilo: femenino, elegante y moderno". Firma de interacción: los filtros de la galería con una pastilla rosa que se desliza entre categorías y las fotos que se reacomodan. Movimiento: una sola entrada orquestada en el hero (la foto se revela con clip-path de abajo arriba). Visor: cualquier foto de la galería o de Servicios se abre en grande en la misma página (dialog modal con anterior/siguiente, deslizar, Esc y tocar fuera para cerrar; respeta el filtro activo).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
