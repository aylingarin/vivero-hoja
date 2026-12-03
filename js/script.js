// ---------- Configuración ----------
const API_URL = "https://fakestoreapi.com/products";
const CLAVE_CARRITO = "carrito";

let productos = [];

// ---------- Utilidades ----------
function formatearPrecio(numero) {
  return numero.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function mostrarMensaje(texto, tipo = "success") {
  const contenedor = document.getElementById("mensaje");
  if (!contenedor) return;

  const alerta = document.createElement("div");
  alerta.className = "alert alert-" + tipo;
  alerta.textContent = texto;
  contenedor.replaceChildren(alerta);
}

// ---------- Carrito (localStorage) ----------
function obtenerCarrito() {
  return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
}

function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  actualizarContador();
}

function actualizarContador() {
  const contador = document.getElementById("contador-carrito");
  if (!contador) return;

  const total = obtenerCarrito().reduce((suma, producto) => suma + producto.cantidad, 0);
  contador.textContent = total;
}

function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  const carrito = obtenerCarrito();
  const existente = carrito.find((p) => p.id === id);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({
      id: producto.id,
      title: producto.title,
      price: producto.price,
      image: producto.image,
      cantidad: 1,
    });
  }

  guardarCarrito(carrito);
  mostrarMensaje('"' + producto.title + '" se agregó al carrito.');
}

// ---------- Página de productos (fetch + cards) ----------
async function cargarProductos() {
  const lista = document.getElementById("lista-productos");
  if (!lista) return;

  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) {
      throw new Error("Error " + respuesta.status);
    }
    productos = await respuesta.json();
    mostrarProductos(lista);
  } catch (error) {
    console.error(error);
    lista.innerHTML = "";
    mostrarMensaje("No pudimos cargar los productos. Intentá de nuevo más tarde.", "danger");
  }
}

function mostrarProductos(lista) {
  lista.innerHTML = "";

  productos.forEach((producto) => {
    lista.innerHTML += `
      <article class="card-producto">
        <img src="${producto.image}" alt="${producto.title}" loading="lazy">
        <h2 class="h6">${producto.title}</h2>
        <p class="precio">${formatearPrecio(producto.price)}</p>
        <button type="button" class="btn btn-success" data-id="${producto.id}">
          Agregar al carrito
        </button>
      </article>
    `;
  });

  lista.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button[data-id]");
    if (boton) {
      agregarAlCarrito(Number(boton.dataset.id));
    }
  });
}

// ---------- Página del carrito ----------
function renderCarrito() {
  const contenedor = document.getElementById("carrito-contenido");
  if (!contenedor) return;

  const carrito = obtenerCarrito();

  if (carrito.length === 0) {
    contenedor.innerHTML = '<p>Tu carrito está vacío. <a href="productos.html">Ver productos</a></p>';
    return;
  }

  let filas = "";
  let total = 0;

  carrito.forEach((producto) => {
    const subtotal = producto.price * producto.cantidad;
    total += subtotal;

    filas += `
      <tr>
        <td>
          <img src="${producto.image}" alt="${producto.title}" class="img-carrito">
          ${producto.title}
        </td>
        <td>${formatearPrecio(producto.price)}</td>
        <td>
          <input type="number" min="1" value="${producto.cantidad}"
                 class="form-control input-cantidad" data-id="${producto.id}"
                 aria-label="Cantidad de ${producto.title}">
        </td>
        <td>${formatearPrecio(subtotal)}</td>
        <td>
          <button type="button" class="btn btn-outline-danger btn-sm btn-eliminar"
                  data-id="${producto.id}" aria-label="Eliminar ${producto.title}">
            Eliminar
          </button>
        </td>
      </tr>
    `;
  });

  contenedor.innerHTML = `
    <div class="table-responsive">
      <table class="table align-middle">
        <caption class="visually-hidden">Productos en el carrito</caption>
        <thead>
          <tr>
            <th scope="col">Producto</th>
            <th scope="col">Precio</th>
            <th scope="col">Cantidad</th>
            <th scope="col">Subtotal</th>
            <th scope="col"><span class="visually-hidden">Acciones</span></th>
          </tr>
        </thead>
        <tbody>${filas}</tbody>
      </table>
    </div>
    <p class="fs-4">Total: <strong>${formatearPrecio(total)}</strong></p>
    <button type="button" class="btn btn-outline-secondary" id="vaciar">Vaciar carrito</button>
    <button type="button" class="btn btn-success" id="comprar">Simular compra</button>
  `;
}

function cambiarCantidad(id, cantidad) {
  if (isNaN(cantidad) || cantidad < 1) {
    cantidad = 1;
  }

  const carrito = obtenerCarrito();
  const producto = carrito.find((p) => p.id === id);
  if (producto) {
    producto.cantidad = cantidad;
    guardarCarrito(carrito);
    renderCarrito();
  }
}

function eliminarDelCarrito(id) {
  const carrito = obtenerCarrito().filter((p) => p.id !== id);
  guardarCarrito(carrito);
  renderCarrito();
  mostrarMensaje("Producto eliminado del carrito.", "info");
}

function iniciarCarrito() {
  const contenedor = document.getElementById("carrito-contenido");
  if (!contenedor) return;

  renderCarrito();

  contenedor.addEventListener("change", (evento) => {
    if (evento.target.classList.contains("input-cantidad")) {
      cambiarCantidad(Number(evento.target.dataset.id), parseInt(evento.target.value));
    }
  });

  contenedor.addEventListener("click", (evento) => {
    const eliminar = evento.target.closest(".btn-eliminar");
    if (eliminar) {
      eliminarDelCarrito(Number(eliminar.dataset.id));
    }

    if (evento.target.id === "vaciar") {
      guardarCarrito([]);
      renderCarrito();
      mostrarMensaje("Vaciaste el carrito.", "info");
    }

    if (evento.target.id === "comprar") {
      guardarCarrito([]);
      renderCarrito();
      mostrarMensaje("¡Gracias por tu compra! Es una simulación: no se realizó ningún pago.");
    }
  });
}

// ---------- Formulario de contacto ----------
function mostrarError(campo, texto) {
  campo.classList.add("is-invalid");
  campo.setAttribute("aria-invalid", "true");
  document.getElementById("error-" + campo.id).textContent = texto;
}

function limpiarError(campo) {
  campo.classList.remove("is-invalid");
  campo.removeAttribute("aria-invalid");
  document.getElementById("error-" + campo.id).textContent = "";
}

function validarFormulario(nombre, email, mensaje) {
  let valido = true;
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  [nombre, email, mensaje].forEach(limpiarError);

  if (nombre.value.trim() === "") {
    mostrarError(nombre, "Ingresá tu nombre.");
    valido = false;
  }

  if (email.value.trim() === "") {
    mostrarError(email, "Ingresá tu correo electrónico.");
    valido = false;
  } else if (!formatoEmail.test(email.value.trim())) {
    mostrarError(email, "El correo no tiene un formato válido.");
    valido = false;
  }

  if (mensaje.value.trim().length < 10) {
    mostrarError(mensaje, "El mensaje debe tener al menos 10 caracteres.");
    valido = false;
  }

  return valido;
}

function iniciarFormulario() {
  const formulario = document.getElementById("formulario-contacto");
  if (!formulario) return;

  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const mensaje = document.getElementById("mensaje-contacto");

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    if (!validarFormulario(nombre, email, mensaje)) {
      return;
    }

    try {
      const respuesta = await fetch(formulario.action, {
        method: "POST",
        body: new FormData(formulario),
        headers: { Accept: "application/json" },
      });

      if (respuesta.ok) {
        formulario.reset();
        mostrarMensaje("¡Gracias! Recibimos tu mensaje y te vamos a responder pronto.");
      } else {
        mostrarMensaje("No se pudo enviar el mensaje. Intentá de nuevo.", "danger");
      }
    } catch (error) {
      console.error(error);
      mostrarMensaje("No se pudo enviar el mensaje. Revisá tu conexión.", "danger");
    }
  });
}

// ---------- Inicio ----------
actualizarContador();
cargarProductos();
iniciarCarrito();
iniciarFormulario();