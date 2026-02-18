function enviar() {
    const n1 = parseInt(document.getElementById("n1").value)

    const n2 = parseInt(document.getElementById("n2").value)

    const suma = n1 + n2
    const resta = n1 - n2
    const multiplicacion = n1 * n2
    const division = n1 / n2
    const modulo = n1 % n2
    alert("numero1: " + n1 + "\n"
        + "numero2: " + n2 + "\n"
        + n1 + "  + " + n2 + " = " + suma + "\n"
        + n1 + " - " + n2 + " = " + resta + "\n"
        + n1 + " * " + n2 + " = " + multiplicacion + "\n"
        + n1 + " / " + n2 + " = " + division + "\n"
        + n1 + " % " + n2 + " = " + modulo)

}

