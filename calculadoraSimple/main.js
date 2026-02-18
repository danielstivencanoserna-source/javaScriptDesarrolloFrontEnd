function calcular() {
  
    const n1 = parseFloat(document.getElementById('n1').value);
    const n2 = parseFloat(document.getElementById('n2').value);
    

    // Realizar operaciones
    const suma = n1 + n2;
    const resta = n1 - n2;
    const multiplicacion = n1 * n2;
    const division = n2 !== 0 ? n1 / n2 : 'No se puede dividir por 0';
    
    // Mostrar resultados
    document.getElementById('suma').textContent = suma.toFixed(2);
    document.getElementById('resta').textContent = resta.toFixed(2);
    document.getElementById('multiplicacion').textContent = multiplicacion.toFixed(2);
    document.getElementById('division').textContent = 
        typeof division === 'number' ? division.toFixed(2) : division;
}
