// datos de la condición
const cupoCata = 8
const inscritos = 5

// condicional de cata abierta o llena
// si el número de cupos es mayor que el número de inscritos devuelve un mensaje " Hay cupos, abrir reserva""  
// si no devuelve "Cata llena, ofrecer lista de espera"

if (cupoCata > inscritos) {
    console.log("Aún hay cupo para la cata de café, ¡inscríbete ya!")
} else {
    console.log("Lo sentimos, el cupo para la cata de café ya está lleno.")
}