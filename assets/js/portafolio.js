const buscador = document.querySelector("#buscar");
const tarjetas = document.querySelectorAll(".proyecto");
const resultado = document.querySelector("#resultado");
document.querySelector("#filtro").hidden = false;

function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

buscador.addEventListener("input", () => {
  const consulta = normalizar(buscador.value.trim());
  let visibles = 0;
  for (const tarjeta of tarjetas) {
    tarjeta.hidden = !normalizar(tarjeta.textContent).includes(consulta);
    if (!tarjeta.hidden) visibles += 1;
  }
  resultado.textContent = consulta ? `Actividades encontradas: ${visibles}.` : "";
});
