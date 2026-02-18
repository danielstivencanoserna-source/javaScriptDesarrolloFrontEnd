function validarEdad() {
    const username = document.getElementById("username").value;
    const age = document.getElementById("age").value;


    if (age >= 18) {
        alert("user: " + username + " if the user is over 18, they can access all the content.")
    } else {
        alert("user: " + username + " If the user is under 18, they cannot access restricted content.")
    }
}