// =====================
// VARIABLES
// =====================
const pacientes = [];

const inputPaciente = document.getElementById("inputPaciente");
const btnRegistrar = document.getElementById("btnRegistrar");
const listaPacientes = document.getElementById("listaPacientes");
const totalPacientes = document.getElementById("totalPacientes");
const btnFinalizar = document.getElementById("btnFinalizar");

// =====================
// REGISTRAR PACIENTE
// =====================
function registrarPaciente() {

    const nombre = inputPaciente.value.trim();  //.value → obtiene lo que el usuario escribió. //.trim() → elimina espacios al inicio y final.

    if (nombre === "") {
        alert("Ingrese un nombre válido");
        return;
    }

    pacientes.push(nombre);

    const nuevaCard = crearCard(nombre); //Llama la función que crea el diseño visual.
    listaPacientes.appendChild(nuevaCard); //Ahora sí aparece en pantalla.

    actualizarTotal();

    inputPaciente.value = ""; //Borra el campo después de registrar.
}


// =====================
// CREAR TARJETA
// =====================
function crearCard(nombre) {

    const card = document.createElement("div");

    card.className = `
        flex items-center gap-4 p-4 
        bg-white dark:bg-slate-800 
        rounded-2xl shadow border 
        border-slate-200 dark:border-slate-700
        hover:shadow-lg transition
    `;

    card.innerHTML = `
        <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            <span class="material-icons text-blue-500">person</span>
        </div>
        <div>
            <h3 class="font-bold text-slate-800 dark:text-white">${nombre}</h3>
            <p class="text-xs text-slate-500">Ingreso registrado</p>
        </div>
    `;

    return card;
}



// =====================
// ACTUALIZAR TOTAL
// =====================
function actualizarTotal() {
    totalPacientes.innerText = pacientes.length;
}


// =====================
// FINALIZAR TURNO
// =====================
function finalizarTurno() {

    alert(`Turno finalizado.\nPacientes atendidos: ${pacientes.length}`);

    pacientes.length = 0; //Esto borra todos los elementos.
    listaPacientes.innerHTML = ""; //Elimina todas las tarjetas del HTML.
    actualizarTotal(); //Vuelve el contador a 0.
}

// =====================
// EVENTOS
// =====================
btnRegistrar.addEventListener("click", registrarPaciente);
btnFinalizar.addEventListener("click", finalizarTurno);
