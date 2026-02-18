function Ingresar() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "danielstivencanoserna@gmail.com" && password === "123") {
        alert("Bienvenido al sistema escuelita si aprendes");
        
        nota1 = prompt("Ingrese primera nota");
        nota2 = prompt("Ingrese segunda nota");
        nota3 = prompt("Ingrese tercera nota");
        nota = (parseFloat(nota1)+parseFloat(nota2)+parseFloat(nota3))/3;

        if(nota>=3){
            alert("Usted ganó la nota en " + nota);
        } else{
            alert("Usted perdió el periodo con un promedio "+nota)
        }
    } else {
        alert("No está permitido entrar al sistema");
    }
}
