function calcularPrecio(cantidad, precioUnitario) {
    const total = cantidad * precioUnitario;
    return total;
}
console.log(calcularPrecio(3, 5));
console.log (calcularPrecio(2, 10)) 

// Una función que decide
function puedeReservar(cantidad) {
    if (cantidad <= 2) {
        return true
    } else {        return false   }

    }