
const ASISTENCIA_KEY = "neoGokuFitAsistenciasV1";

let emailSeleccionado = "";

// Mostrar los usuarios registrados
function mostrarUsuarios() {

    let lista = document.getElementById("lista-usuarios");
    let buscar = document.getElementById("buscar-usuario").value.toLowerCase();

    lista.innerHTML = "";

    let usuarios = get_user_list();

    usuarios.forEach(function(usuario) {

        if (usuario.name.toLowerCase().includes(buscar) ||
            usuario.email.toLowerCase().includes(buscar)) {

            let boton = document.createElement("button");

            boton.textContent = usuario.name + " - " + usuario.email;
            boton.className = "usuario-item";

            boton.addEventListener("click", function() {

                emailSeleccionado = usuario.email;

                document.getElementById("usuario-seleccionado").innerText = usuario.name;

                document.getElementById("zona-asistencia").hidden = false;

            });

            lista.appendChild(boton);
        }
    });

    if (lista.innerHTML === "") {
        lista.innerText = "No hay usuarios disponibles.";
    }
}

// Registrar asistencia
document.getElementById("form-asistencia").addEventListener("submit", function(event) {

    event.preventDefault();

    let ingreso = document.getElementById("hora-ingreso").value;
    let salida = document.getElementById("hora-salida").value;

    // Obtener la fecha automáticamente
    let fecha = new Date().toLocaleDateString("sv-SE");

    // Validación 1: usuario seleccionado
    if (emailSeleccionado === "") {
        alert("Selecciona un usuario");
        return;
    }

    // Validación 2: horas vacías
    if (ingreso === "" && salida === "") {
        alert("Debes ingresar al menos una hora");
        return;
    }

    // Validación 3: verificar las horas
    if (ingreso !== "" && salida !== "" && salida <= ingreso) {
        alert("La hora de salida debe ser mayor a la hora de ingreso");
        return;
    }

    // Obtener los registros guardados
    let registros = JSON.parse(localStorage.getItem(ASISTENCIA_KEY)) || [];

    // Registrar ingreso
    if (ingreso !== "") {
        registros.push({
            id: crypto.randomUUID(),
            email: emailSeleccionado,
            fecha: fecha,
            hora: ingreso,
            tipo: "Ingreso"
        });
    }

    // Registrar salida
    if (salida !== "") {
        registros.push({
            id: crypto.randomUUID(),
            email: emailSeleccionado,
            fecha: fecha,
            hora: salida,
            tipo: "Salida"
        });
    }

    // Guardar asistencia
    localStorage.setItem(ASISTENCIA_KEY, JSON.stringify(registros));

    document.getElementById("mensaje-asistencia").innerText =
        "Asistencia registrada correctamente.";

    document.getElementById("form-asistencia").reset();

});

// Buscar usuarios
document.getElementById("buscar-usuario").addEventListener("input", mostrarUsuarios);

// Mostrar usuarios al abrir la página
mostrarUsuarios();
