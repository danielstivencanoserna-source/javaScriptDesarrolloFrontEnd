// function calcular() {

//     const peso = parseFloat(document.getElementById("peso").value);
//     const altura = parseFloat(document.getElementById("altura").value);

//     if (peso <= 0 || altura <= 0 || isNaN(peso) || isNaN(altura)) {
//         alert("Por favor ingrese valores válidos");
//         return;
//     }

//     const alturaMetros = altura / 100;
//     const imc = peso / (alturaMetros * alturaMetros);

//     alert(
//         "Peso: " + peso + " kg\n" +
//         "Altura: " + alturaMetros.toFixed(2) + " m\n" +
//         "IMC: " + imc.toFixed(2)
//     );
// }

// function calcular(peso, altura){

//     const peso = parseFloat(document.getElementById("peso").value);
//     const altura = parseFloat(document.getElementById("altura").value);

//     const resultado = peso / (altura * altura);

//     if (resultado < 18.5) {
//         return 'Bajo de peso'
//     } else if (resultado >= 18.5 &&  resultado <= 24.9) {
//         return 'Normal'
//     } else if (resultado <= 29.9) {
//         return 'sobrepesos'
//     } else {
//         return 'Obeso'
//     }
// }

function calcular() {

    const pesoKg = parseFloat(document.getElementById("peso").value);
    const alturaCm = parseFloat(document.getElementById("altura").value);

    const altura = alturaCm / 100; 
    const imc = pesoKg / (altura * altura);

    let resultado = "";

    if (imc < 18.5) {
        resultado = "Bajo peso";
    } else if (imc < 25) {
        resultado = "Normal";
    } else if (imc < 30) {
        resultado = "Sobrepeso";
    } else {
        resultado = "Obesidad";
    }

    alert("Su IMC es: " + imc.toFixed(2) + " - " + resultado);
}

