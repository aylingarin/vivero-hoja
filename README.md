# Hoja Store

Tienda online de ejemplo, hecha como proyecto final del curso de desarrollo web. Muestra productos obtenidos de una API REST, permite armar un carrito de compras y enviar un mensaje de contacto.

**Sitio publicado:** https://aylingarin.github.io/vivero-hoja/

## Qué hace

- **Productos:** se piden a la [Fake Store API](https://fakestoreapi.com/products) con `fetch` y se muestran en cards con imagen, título y precio.
- **Carrito:** se agregan productos desde las cards, el contador se actualiza en tiempo real y todo se guarda en `localStorage`, así que no se pierde al recargar.
- **Edición del carrito:** se puede cambiar la cantidad, eliminar productos, vaciar el carrito y simular la compra. El total se recalcula solo.
- **Contacto:** formulario validado con JavaScript (campos requeridos y formato de correo) y enviado con [Formspree](https://formspree.io).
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
├── img/
│   └── logo.svg
└── pages/
    ├── productos.html
    ├── carrito.html
    ├── resenas.html
    └── contacto.html
```

## Tecnologías

HTML5, CSS3, Bootstrap 5, JavaScript (fetch, DOM, localStorage), Google Fonts y Formspree.