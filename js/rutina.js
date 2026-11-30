const formulario = document.getElementById("formularioRutina");
const tablaRutinas = document.getElementById("tablaRutinas");

let rutinas = JSON.parse(localStorage.getItem("rutinas")) || [];

// Mostrar rutinas guardadas al cargar la página
mostrarRutinas();

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombreRutina = document.getElementById("nombreRutina").value.trim();
    const ejercicio = document.getElementById("ejercicio").value.trim();
    const series = document.getElementById("series").value;
    const repeticiones = document.getElementById("repeticiones").value;
    const dia = document.getElementById("dia").value;

    // Validaciones
    if (nombreRutina === "") {
        alert("Debe ingresar el nombre de la rutina");
        return;
    }

    if (ejercicio === "") {
        alert("Debe ingresar un ejercicio");
        return;
    }

    if (series === "" || Number(series) <= 0) {
        alert("Las series deben ser mayores a 0");
        return;
    }

    if (repeticiones === "" || Number(repeticiones) <= 0) {
        alert("Las repeticiones deben ser mayores a 0");
        return;
    }

    if (dia === "") {
        alert("Debe seleccionar un día");
        return;
    }

    const rutina = {
        nombre: nombreRutina,
        ejercicio: ejercicio,
        series: Number(series),
        repeticiones: Number(repeticiones),
        dia: dia
    };

    rutinas.push(rutina);
    guardarRutinas();
    mostrarRutinas();
    formulario.reset();

    alert("Rutina agregada correctamente");
});

function guardarRutinas() {
    localStorage.setItem("rutinas", JSON.stringify(rutinas));
}

function mostrarRutinas() {
    tablaRutinas.innerHTML = "";

    rutinas.forEach(function (rutina, indice) {
        tablaRutinas.innerHTML += `
            <tr>
                <td>${rutina.nombre}</td>
                <td>${rutina.ejercicio}</td>
                <td>${rutina.series}</td>
                <td>${rutina.repeticiones}</td>
                <td>${rutina.dia}</td>
                <td>
                    <button class="botonEliminar" onclick="eliminarRutina(${indice})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

function eliminarRutina(indice) {
    const confirmar = confirm("¿Está seguro que desea eliminar esta rutina?");
    if (!confirmar) return;

    rutinas.splice(indice, 1);
    guardarRutinas();
    mostrarRutinas();
}