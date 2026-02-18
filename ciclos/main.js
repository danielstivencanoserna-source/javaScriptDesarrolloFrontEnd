/*for (inicio; condicion; incremento) {
    // código que se repite
}*/


function validarP() {
    alert("Ciclo Para")
    for (a = 10; a <= 30; a=a+2) {
      alert("veces: " + a + " Para")
    }
}


let notas = [3.5, 4.0, 2.8, 4.5];
let suma = 0;

for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
}

let promedio = suma / notas.length;
console.log(promedio);
