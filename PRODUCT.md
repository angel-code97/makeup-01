# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro + Tailwind, sitio estático. Todo el contenido editable (servicios, precios, paquetes, horario, WhatsApp, redes) vive en `src/data/negocio.json` para poder cambiarlo sin tocar el diseño. Imágenes optimizadas con `astro:assets`. Hosting aún sin definir. Por ahora es versión de prueba: `<meta name="robots" content="noindex">`.

## Users

Mujeres de Huitzuco, Guerrero, y alrededores que buscan uñas, cejas, pestañas, maquillaje o peinado, ya sea para el día a día o para un evento (boda, XV años, graduación). El 90% llega desde el celular, normalmente desde Facebook o un enlace de WhatsApp. Su trabajo: ver servicios, precios y trabajos, y escribir por WhatsApp para agendar o cotizar.

## Product Purpose

Landing page de una sola página para **Nelly's Makeup & Nails**. Muestra servicios con precio de referencia, paquetes para eventos y galería de trabajos, y lleva a la clienta a WhatsApp con un mensaje ya escrito. El éxito es una conversación de WhatsApp iniciada desde la página, sobre todo para cotizar paquetes de evento.

## Positioning

Un solo lugar y una sola profesional para todo el arreglo: uñas, cejas, pestañas, maquillaje y peinado. La dueña es maquillista y manicurista profesional. Para un evento, la clienta resuelve el look completo con una sola persona. No hay más diferenciadores confirmados; no inventar otros.

## Operating Context

- Salón físico en Calle José María Morelos, en la parte de atrás de la cancha deportiva, Huitzuco, Guerrero, México. A domicilio: el día del evento, opcional, dentro del paquete Novia / XV años.
- La reserva y la cotización ocurren en WhatsApp; la página no agenda.
- Facebook es el canal de descubrimiento principal, junto con WhatsApp.
- El precio final depende del diseño, por eso los precios se publican como "desde $X".

## Capabilities and Constraints

- Servicios:
  - Uñas: acrílicas, soft gel, acripie, gel semipermanente, pedicure.
  - Cejas y pestañas: diseño de ceja, ceja HD, aplicación de pestañas.
  - Maquillaje y peinado: maquillaje, peinado.
- Paquetes para eventos: Novia, XV años y Graduación (contenido pendiente). Son la línea de mayor ingreso y deben destacar.
- Cada servicio y paquete abre WhatsApp (`wa.me`) con un mensaje prellenado y codificado.
- Textos en español de México, cercanos y claros.
- Datos confirmados (en `negocio.json`): horario lunes a sábado 9:00–19:00 y domingo 9:00–15:30; WhatsApp 52 733 127 1009; Facebook e Instagram (@nellymakeup_nails); precios: uñas desde $300 (según largo y diseño), gel semipermanente desde $140 (un tono; extras con costo), diseño de ceja $200, ceja HD $280, maquillaje y peinado social $850, maquillaje y peinado XV/novia $1,200; paquete Novia / XV años $3,500 (maquillaje de la festejada + persona extra, prueba de maquillaje, uñas, kit de retoque, diseño de cejas, domicilio opcional el día del evento).
- Pendientes: ninguno con marcador. Graduación se muestra como "Descuentos especiales" con invitación a pedir información.
- Pie de página con el crédito "Hecho por Kódex Studio" enlazado a https://kodexstudio.com.mx/.

## Brand Commitments

- Nombre: Nelly's Makeup & Nails.
- Paleta: Rouge Noir, propuesta por el diseño y elegida por la clienta: negro cálido #15110F, crema #FAF6F1, nude rosado #E8D9CC, taupe #6B5B52, vino #6B1E2E (botones sobre claro) y nude #D8B9A6 (botones sobre oscuro). Sustituye a las paletas anteriores (marfil/carbón y opción 2). La clienta descartó el rosa brillante en los botones por poco elegante.
- Las fotos van en rectángulos de esquinas suaves; la clienta descartó el arco de uña.
- Tono: femenino, elegante y moderno, de salón profesional y no de plantilla genérica. Inspirado en las referencias sin copiarlas.

## Evidence on Hand

- `referencias/hero.jpg`: foto para la portada.
- `referencias/fondo-seccion*.jpg`: fotos de ambiente (polvos y brochas, paleta de sombras, retrato maquillado, aplicación de labial) para fondos de sección.
- `referencias/referencia-*.jpg` y `paleta-*.jpg`: referencias visuales, no material publicable.
- Fotos de trabajos reales (12, con marca de agua de Nelly's) en `src/assets/fotos/` por categoría: unas (4), cejas-pestanas (1), maquillaje (4), peinados (3). Alimentan la galería y las fotos de categoría en Servicios. Agregar más es soltarlas en la carpeta.
- No hay precios, testimonios, reseñas, años de experiencia, premios ni número de clientas. No inventarlos; usar marcadores como [PRECIO].

## Product Principles

1. WhatsApp a un toque: cada servicio, cada paquete y la página entera llevan a una conversación con el mensaje ya escrito.
2. Los eventos pagan el salón: los paquetes Novia, XV y Graduación reciben el mayor peso visual.
3. Celular primero: se diseña para una mano y una pantalla de 360–430 px; el escritorio es la adaptación.
4. Solo hechos verificables: lo que falta se ve como marcador, nunca como dato inventado.
5. Editable sin diseñador: el contenido vive en un JSON, no en el marcado.

## Accessibility & Inclusion

Texto legible en celular, objetivos táctiles de al menos 44 px de alto y buen contraste (WCAG AA) sobre fotos y fondos oscuros.
