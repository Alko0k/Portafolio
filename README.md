# Portafolio Web - Andres Moreno Romero

Proyecto desarrollado con **HTML5, CSS3 y JavaScript (Vanilla JS)** siguiendo las especificaciones del Proyecto Integrador.

## Estructura del proyecto
- `index.html`: Estructura semántica con los 10 elementos de referencia y estados de carga/error.
- `styles.css`: Estilos responsive para móvil (`375px`), tablet (`768px`) y computador (`1024px+`).
- `app.js`: Consumo asíncrono mediante `fetch()` de `public/perfil.json`, manejo de estados y menú móvil.
- `public/perfil.json`: Datos externos del perfil.
- `public/avatar.png`: Imagen de perfil (reemplázala por tu foto o avatar sin fondo).

## Cómo ejecutarlo localmente
1. Abre la carpeta en Visual Studio Code.
2. Ejecuta `index.html` usando la extensión **Live Server** (es necesario un servidor local para que `fetch()` pueda leer el archivo JSON sin bloqueo CORS).
