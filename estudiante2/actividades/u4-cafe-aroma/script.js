"use strict";

// 1. SELECCIÓN POR ID
// Devuelve un elemento que tenga el identificador indicado.
function cambiarMensaje() {
  const mensaje = document.getElementById("mensaje");

  mensaje.textContent =
    "¡Hoy es un buen día para disfrutar un café en Café Aroma!";
}

document.getElementById("btnMensaje")
  .addEventListener("click", cambiarMensaje);


// 2. SELECCIÓN POR CLASE
// Devuelve una colección de elementos con la clase indicada.
function destacarProductos() {
  const productos = document.getElementsByClassName("producto");
  const boton = document.getElementById("btnDestacar");

  const activar = boton.getAttribute("aria-pressed") !== "true";

  for (let i = 0; i < productos.length; i++) {
    productos[i].classList.toggle("destacado", activar);
  }

  boton.setAttribute("aria-pressed", String(activar));

  boton.textContent = activar
    ? "Quitar destacado"
    : "Destacar productos";

  document.getElementById("resultadoClases").textContent = activar
    ? `Se destacaron ${productos.length} productos.`
    : "Se quitó el destacado de los productos.";
}

document.getElementById("btnDestacar")
  .addEventListener("click", destacarProductos);


// 3. SELECCIÓN POR ETIQUETA
// Busca etiquetas li dentro de la lista de beneficios.
function contarBeneficios() {
  const lista = document.getElementById("beneficios");
  const elementos = lista.getElementsByTagName("li");

  document.getElementById("resultadoEtiquetas").textContent =
    `Nuestra cafetería ofrece ${elementos.length} beneficios.`;
}

document.getElementById("btnContar")
  .addEventListener("click", contarBeneficios);


// 4. SELECCIÓN POR NAME
// Recupera los controles que comparten el atributo name.
function confirmarTamano() {
  const opciones = document.getElementsByName("tamano");
  let seleccionado = "";

  for (let i = 0; i < opciones.length; i++) {
    if (opciones[i].checked) {
      seleccionado = opciones[i].value;
      break;
    }
  }

  const resultado = document.getElementById("resultadoPedido");

  if (seleccionado === "") {
    resultado.textContent = "Primero selecciona un tamaño.";
  } else {
    resultado.textContent =
      `Seleccionaste una bebida de tamaño ${seleccionado}.`;
  }
}

document.getElementById("btnPedido")
  .addEventListener("click", confirmarTamano);