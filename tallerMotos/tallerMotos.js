/*Un HTML con:

Input para nombre del cliente

Select (lista desplegable) con productos desde un objeto

Botón para registrar cliente

Botón para cerrar jornada

Un JavaScript que:

Guarde los clientes y productos*/

let registros = [];

// Función para registrar cliente y producto


function registrarCliente() {
    const nombre = document.getElementById("cliente").value;
    const producto = document.getElementById("producto").value;

    if (nombre === "" || producto === "") {
        alert("Ingrese el nombre y seleccione un producto");
    } else {
        registros.push({ cliente: nombre, producto: producto });
        alert("Cliente y producto registrados");

        // Limpiar campos
        document.getElementById("cliente").value = "";
        document.getElementById("producto").value = "";
    }
}

// Función para cerrar jornada y mostrar resumen
function cerrarJornada() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    if (registros.length === 0) {
        lista.innerHTML = "<li>No hubo clientes hoy</li>";
    } else {
        for (let i = 0; i < registros.length; i++) {
            let item = document.createElement("li");
            item.textContent =
                "Cliente: " + registros[i].cliente +
                "- Producto: " + registros[i].producto;
            lista.appendChild(item);
        }

        let total = document.createElement("li");
        total.textContent = "Total de clientes: " + registros.length;
        lista.appendChild(total);
    }
}









//objeto con productos del taller

// const productos = {
//     aceite: "Aceite de motor",
//     kitArrastre: "kit de arrastre   ",
//     filtro: "Filtro de aire",
//     llanta: "Llanta"
// };

// //variables para guardar producntos dentro del arreglo
// let registros = [];

// //cargar productos en el select

// const selectProducto = document.getElementById("producto");

// for (let clave in productos) {
//     let opcion = document.createElement("opcion")
//     opcion.value = productos[clave];
//     opcion.textContent = productos[clave];
//     selectProducto.appendChild(opcion);
// }

// // Función para cerrar jornada
// function cerrarJornada() {
//     let lista = document.getElementById("lista");
//     lista.innerHTML = "";

//     if (registros.length === 0) {
//         lista.innerHTML = "<li>No hubo clientes hoy</li>";
//     } else {
//         for (let i = 0; i < registros.length; i++) {
//             let item = document.createElement("li");
//             item.textContent =
//                 "Cliente: " + registros[i].cliente +
//                 " - Producto: " + registros[i].producto;
//             lista.appendChild(item);
//         }

//         let total = document.createElement("li");
//         total.textContent = "Total de clientes: " + registros.length;
//         lista.appendChild(total);
//     }
// }
