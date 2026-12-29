# METAL.LAB

Página estática del taller de maquinaria industrial de Logroño. HTML, CSS y JavaScript nativo. Sin compilación ni dependencias de ejecución.

## Prueba local

Desde la raíz, ejecuta `python3 -m http.server 8000 --bind 127.0.0.1` y abre http://localhost:8000/. El servidor local también sirve el PDF privado. Para publicar, usa exclusivamente los archivos versionados.

## Instalación y consulta sin conexión

La PWA requiere HTTPS o localhost. Abre la página con conexión y espera a que se active el service worker.

- Android con Chrome y ordenador con Chrome o Edge. Usa la opción de instalación del navegador.
- iPhone con Safari. Pulsa Compartir, Añadir a pantalla de inicio y activa Abrir como app web si aparece.

Para comprobar la caché, desconecta la red y vuelve a abrir la página. Los datos de contacto siguen visibles. Las llamadas y los mensajes dependen de la aplicación y la conectividad del dispositivo.

## Mantenimiento

La franja de servicios recorre la pantalla de derecha a izquierda cada 30 segundos. El control de la izquierda pausa y reanuda el recorrido con un clic o con la barra espaciadora. Con movimiento reducido, el texto se muestra completo en líneas estáticas. Al editar la franja, actualiza ambos textos de index.html para que coincidan.

Edita el contenido en index.html y el diseño en style.css. El registro del service worker está en el encabezado HTML. manifest.webmanifest define la instalación. Actualiza la lista de recursos en sw.js y aumenta el número de versión de la caché con cada cambio publicado. Tras cerrar las pestañas antiguas, vuelve a abrir la página para usar la nueva versión.

Las rutas relativas permiten servir la raíz o una subcarpeta como /melalabasico/. El repositorio está preparado para GitHub Pages desde main, raíz. Despliegue y dominio pendientes de autorización.

## Fuentes

Servicios, contactos e icono original de 512 px proceden de https://metallab.es/. Los iconos de 180 y 192 px se derivan de ese original. El PNG naranja es el archivo facilitado. Geist variable Latin procede de Fontsource y su licencia figura en OFL.txt.
