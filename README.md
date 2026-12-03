# Vivero Hoja

Tienda online de un vivero ficticio de plantas de interior en San Isidro, Buenos Aires. Proyecto final del curso de desarrollo web: muestra las plantas desde un archivo de datos, permite armar un carrito de compras y enviar un mensaje de contacto.

**Sitio publicado:** https://aylingarin.github.io/vivero-hoja/

## Qué hace

- **Plantas:** se cargan con `fetch` desde `data/productos.json` y se muestran en cards con imagen, nombre, descripción y precio.
- **Carrito:** se agregan plantas desde las cards, el contador se actualiza en tiempo real y todo se guarda en `localStorage`, así que no se pierde al recargar.
- **Edición del carrito:** se puede cambiar la cantidad, eliminar plantas, vaciar el carrito y simular la compra. El total se recalcula solo.
- **Contacto:** formulario validado con JavaScript (campos requeridos y formato de correo) y enviado con [Formspree](https://formspree.io), más un mapa de Google Maps (iframe).
- **Reseñas:** distribuidas con CSS Grid.
- **Diseño responsivo:** Bootstrap, Flexbox, Grid y Media Queries.
- **Accesibilidad y SEO:** HTML semántico, `alt` en las imágenes, enlace para saltar al contenido, navegación con teclado, `aria-live` en los mensajes y metaetiquetas en cada página.

## Estructura

```
vivero-hoja/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── data/
│   └── productos.json
├── img/
│   ├── logo.svg
│   └── (imágenes de las plantas)
└── pages/
    ├── productos.html
    ├── carrito.html
    ├── resenas.html
    └── contacto.html
```

## Rutas relativas

Las páginas de `pages/` llegan a las demás carpetas con `../`: por ejemplo `../css/styles.css`, `../img/logo.svg` y `../data/productos.json`. El `index.html`, que está en la raíz, usa `css/styles.css`, `img/logo.svg` y `pages/productos.html`.

## Tecnologías

HTML5, CSS3, Bootstrap 5, JavaScript (fetch, DOM, localStorage), Google Fonts y Formspree.
