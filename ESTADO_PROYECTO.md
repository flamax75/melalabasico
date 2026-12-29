# Estado del proyecto

29 de diciembre de 2026. Primera versión de METAL.LAB Básica en main. Sitio estático con cinco servicios, contacto directo y PWA. GitHub Pages y dominio pendientes.

## Identidad y contenido

El manual recomienda el logotipo con lema para la web. El PNG suministrado y el logotipo encontrado en la web carecen de lema. Se conserva el original naranja sobre negro y se explica la actividad en el título y la presentación. La tipografía Geist Regular se identificó en el PDF.

Datos contrastados con https://metallab.es/ el 29 de diciembre de 2026. Logroño, La Rioja. Teléfono y WhatsApp +34 614 453 700. Correo tallermetal.lab@gmail.com.

## Comprobaciones

La caché 2 incorpora la diagonal naranja semitransparente, los separadores naranjas, la sombra sutil de los títulos y la franja de servicios bajo la cabecera. La franja es la única animación y admite pausa y movimiento reducido.

Chromium en localhost bajo /melalabasico/ confirmó la continuidad del recorrido, la vista estática y la recarga sin conexión a 320, 390 y 1440 px. Se verificaron el foco visible, la pausa con teclado y los destinos de los tres enlaces. Sin errores de consola ni de instalabilidad.

Chrome sin interfaz en localhost bajo /melalabasico/. Sin errores de instalabilidad ni excepciones de JavaScript. Anchos emulados de 320, 390 y 1440 px sin desbordamiento horizontal. Recarga sin conexión en escritorio con service worker activo, fuente, logotipo y tres enlaces disponibles. Sintaxis de sw.js validada con Node.

Pendiente de comprobación en dispositivos físicos la instalación desde los menús de Android, iPhone y escritorio y la apertura de las aplicaciones de contacto.
