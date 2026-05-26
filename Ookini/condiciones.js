// Condiciones para reservar tazas especiales en el día
// Una persona puede reservar máximo 2 tazas por día en preparaciones especiales

const tazasDiaEspeciales = 2
const personas = 1

if (tazasDiaEspeciales >= personas) {
    console.log("¡Felicidades! Puedes resevar una taz más en preparaciones especiales hoy.")
} else {
    console.log("Lo sentimos, ya solicitaste tus 2 tazas especiales de hoy.")
}