// 1. Seleccionamos el formulario usando su ID
const form = document.getElementById('contactForm');

// 2. Escuchamos el evento "submit" (cuando se hace clic en Registrarse)
form.addEventListener('submit', function(event) {
    
    // Evitamos que la página se recargue (comportamiento por defecto)
    event.preventDefault();

    // 3. Obtenemos los valores de los inputs usando sus IDs
    const name = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    const confirmPass = document.getElementById('confirm-password').value;

    // 4. Una validación sencilla: ¿Las contraseñas son iguales?
    if (pass !==  confirmPass) {
        alert("¡Error! Las contraseñas no coinciden. Inténtalo de nuevo.");
        return; // Detiene la ejecución si hay error
    }

    // 5. Si todo está bien, mostramos un mensaje de éxito
    alert(`¡Bienvenido, ${name}! Tu cuenta ha sido creada con éxito.`);
    
    // Opcional: Limpiar el formulario después del registro
    formulario.reset();
});