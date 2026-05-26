console.log ("V60");
console.log ("Kyoto drip");
console.log ("Siphon");
console.log ("Prensa francesa");

//Lista de métodos de preparación de café
const metodosPreparacion = ["V60", "Kyoto drip", "Siphon", "Prensa francesa"]

// Imprimir cada método de preparación de café
for (const metodo of metodosPreparacion) {
    console.log(metodo)
}   

console.log("¡Disfruta tu café preparado con el método que más te guste!")

// Bucle de reservas de tazas especiales

const reservasDelDia = [2, 1, 2, 1, 2];
let totalTazas = 0;

for (const cantidad of reservasDelDia) {
    totalTazas += cantidad;
}
