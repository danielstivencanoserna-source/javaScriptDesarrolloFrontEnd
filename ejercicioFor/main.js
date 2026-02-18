let notas = []; //Se crea un arreglo vacío Aquí se van a guardar todas las notas del estudiante

function agregarNota() {
    let nota = parseFloat(document.getElementById("nota").value); //document.getElementById("nota") → busca el input .value → obtiene lo que escribió el usuario (texto) parseFloat() → convierte ese texto a número decimal

    if (isNaN(nota)) {
        alert("Ingrese una nota válida");
        return;
    }

    notas.push(nota);
    document.getElementById("nota").value = ""; //Borra el contenido del input
    alert("Nota agregada");
}


function calcularPromedio() {
    if (notas.length === 0) {    //notas.length → cantidad de notas
        alert("No hay notas registradas");
        return; //funcion se detiene
    }

    let suma = 0; //Aquí se acumulará la suma de todas las notas --> Siempre se inicia en 0

    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }

    let promedio = suma / notas.length;

    document.getElementById("resultado").innerText =
        "El promedio del estudiante es: " + promedio.toFixed(2);
}

