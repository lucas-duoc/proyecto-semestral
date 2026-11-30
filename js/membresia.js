// Obtener elementos del DOM
const formulario = document.getElementById("formulario-membresia");
const tabla = document.getElementById("tabla-membresias");

// Recuperar membresías guardadas en LocalStorage
let membresias = JSON.parse(localStorage.getItem("membresiasGuardadasXD")) || [];

// Mostrar membresías al cargar la página
mostrarMembresias();

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    // Obtener los valores de los inputs
    const correo = document.getElementById("correo-usuario").value.trim();
    const plan = document.getElementById("tipo-plan").value;
    const fechaInicio = document.getElementById("fecha-inicio").value;

    // VALIDACIÓN 1: Ningún campo vacio
    if (correo === "" || plan === "" || fechaInicio === "") {
        alert("Todos los campos son obligatorios.");
        return;
    }

    // VALIDACIÓN 2: El correo debe corresponder a un usuario registrado
    if (typeof find_user === "function" && !find_user(correo)) {
        alert("El correo no pertenece a ningún usuario registrado.");
        return;
    }

    // VALIDACIÓN 3: La fecha de inicio no puede ser anterior a hoy
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const fechaSeleccionada = new Date(fechaInicio + "T00:00:00");

    if (fechaSeleccionada < hoy) {
        alert("La fecha de inicio no puede ser una fecha pasada.");
        return;
    }

    // Crear objeto de la membresía
    const nuevaMembresia = {
        correo: correo,
        plan: plan,
        fechaInicio: fechaInicio
    };

    // Guardar en el arreglo y actualizar LocalStorage
    membresias.push(nuevaMembresia);
    localStorage.setItem("membresiasGuardadasXD", JSON.stringify(membresias));

    alert("¡Membresía activada exitosamente!");

    // Limpiar formulario y refrescar tabla
    formulario.reset();
    mostrarMembresias();
});

function mostrarMembresias() {
    tabla.innerHTML = "";

    if (membresias.length === 0) {
        tabla.innerHTML = "<tr><td colspan='4'>No hay membresías activas.</td></tr>";
        return;
    }

    membresias.forEach(function (m, indice) {
        tabla.innerHTML += `
            <tr>
                <td>${m.correo}</td>
                <td>${m.plan}</td>
                <td>${m.fechaInicio}</td>
                <td>
                    <button type="button" class="boton-eliminar" onclick="eliminarMembresia(${indice})">
                        Cancelar
                    </button>
                </td>
            </tr>
        `;
    });
}

function eliminarMembresia(indice) {
    const confirmar = confirm("¿Deseas cancelar esta membresía?");
    if (!confirmar) return;

    membresias.splice(indice, 1);
    localStorage.setItem("membresiasGuardadasXD", JSON.stringify(membresias));
    mostrarMembresias();
}