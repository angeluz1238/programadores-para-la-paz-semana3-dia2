function evaluarInformacion(tieneFuente, estaVerificada) {
  if (tieneFuente === false&& estaVerificada === false) {
    return "La información puede compartirse con responsabilidad."
  } else {
    return "La información debe revisarse antes de compartirse."
  }
}

const resultado = evaluarInformacion(true, false)

console.log("Evaluación de información:")
console.log(resultado)
