function calcularPrecio(precioUnitario, cantidad) {
  const total = precioUnitario * cantidad;
  return total;
}

// function puedeReservar(cantidad) {
//   return cantidad <= 2;
// }

function puedeReservar(tazasDisponibles) {
  return tazasDisponibles > 0;
} 

// const botonReservar = document.querySelector("#boton-reservar"); 

// botonReservar.addEventListener("click", function() {
// console.log("El usuario hizo clic");
// });

const botonReservarUnaTaza = document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector("#contador-tazas");

botonReservarUnaTaza.addEventListener("click", function() {
  const tazasActuales = Number(contadorTazas.textContent);

  if (puedeReservar(tazasActuales)) {
    contadorTazas.textContent = tazasActuales - 1;
  } else {
    botonReservarUnaTaza.textContent = "Sin cupos";
    botonReservarUnaTaza.disabled = true;
  }
});
