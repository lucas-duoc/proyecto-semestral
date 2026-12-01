// 1. Obtener elementos del DOM
const formulario = document.getElementById("formulario-membresia");
const tabla = document.getElementById("tabla-membresias");

// 2. Recuperar membresías guardadas en LocalStorage
let membresias = JSON.parse(localStorage.getItem("membresiasGuardadasXD")) || [];

// 3. Mostrar membresías al cargar la página por primera vez
mostrarMembresias();

// 4. Evento submit para el formulario
formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    // Obtener y limpiar valores de los inputs
    const correo = document.getElementById("correo-usuario").value.trim();
    const plan = document.getElementById("tipo-plan").value;

    // VALIDACIÓN 1: Verificar que ningún campo esté vacío
    if (!correo || !plan) {
        alert("Por favor, completa todos los campos obligatorios.");
        return; // Detiene la ejecución si falta algún campo
    }

    // VALIDACIÓN 2: El correo debe corresponder a un usuario registrado
    if (typeof find_user === "function" && !find_user(correo)) {
        alert("El correo no pertenece a ningún usuario registrado.");
        return;
    }

    // Crear objeto de la membresía
    const nuevaMembresia = {
        correo: correo,
        plan: plan
    };

    // Guardar en el arreglo y actualizar LocalStorage
    membresias.push(nuevaMembresia);
    localStorage.setItem("membresiasGuardadasXD", JSON.stringify(membresias));

    alert("¡Membresía activada exitosamente!");

    
    formulario.reset();
    mostrarMembresias();
});

// 5. Funciones auxiliares (Renderizado y Eliminación)
function mostrarMembresias() {
    tabla.innerHTML = "";

    if (membresias.length === 0) {
        tabla.innerHTML = "<tr><td colspan='3'>No hay membresías activas.</td></tr>";
        return;
    }

    membresias.forEach(function (m, indice) {
        tabla.innerHTML += `
            <tr>
                <td>${m.correo}</td>
                <td>${m.plan}</td>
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
