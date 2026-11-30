const formulario = document.getElementById("formulario-peso");
const tabla = document.getElementById("tabla-peso");

// Recuperar registros de evaluaciones guardadas en LocalStorage
let evaluaciones = JSON.parse(localStorage.getItem("evaluacionesPesoXD")) || [];

// Mostrar evaluaciones al cargar la página
mostrarEvaluaciones();

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const correo = document.getElementById("correo-peso").value.trim();
    const peso = document.getElementById("peso-kg").value;
    const estatura = document.getElementById("estatura-cm").value;

    // VALIDACIÓN 1: Verificar que ningún campo esté vacío
    if (correo === "" || peso === "" || estatura === "") {
        alert("Todos los campos son obligatorios. Intentar nuevamente.");
        return;
    }

    // VALIDACIÓN 2: Comprobar que el correo corresponda a un usuario existente en storage.js
    if (typeof find_user === "function" && !find_user(correo)) {
        alert("El correo no pertenece a ningún usuario registrado.");
        return;
    }

    // VALIDACIÓN 3: Peso y estatura deben ser valores positivos mayores a cero
    if (Number(peso) <= 0 || Number(estatura) <= 0) {
        alert("El peso y la estatura deben ser valores mayores a 0.");
        return;
    }

    // Cálculo del IMC (Índice de Masa Corporal): Peso / (Estatura en metros)^2
    const estaturaMetros = Number(estatura) / 100;
    const imcCalculado = (Number(peso) / (estaturaMetros * estaturaMetros)).toFixed(1);

    // Determinar la categoría del IMC
    let estadoIMC = "Normal";
    if (imcCalculado < 18.5) {
        estadoIMC = "Bajo peso";
    } else if (imcCalculado >= 25 && imcCalculado < 30) {
        estadoIMC = "Sobrepeso";
    } else if (imcCalculado >= 30) {
        estadoIMC = "Obesidad";
    }

    // Crear objeto de evaluación
    const nuevaEvaluacion = {
        correo: correo,
        peso: Number(peso),
        estatura: Number(estatura),
        imc: imcCalculado,
        estado: estadoIMC
    };

    evaluaciones.push(nuevaEvaluacion);
    localStorage.setItem("evaluacionesPesoXD", JSON.stringify(evaluaciones));

    alert("Evaluación física registrada con éxito.");

    formulario.reset();
    mostrarEvaluaciones();
});

function mostrarEvaluaciones() {
    tabla.innerHTML = "";

    if (evaluaciones.length === 0) {
        tabla.innerHTML = "<tr><td colspan='6'>No hay registros de peso evaluados.</td></tr>";
        return;
    }

    evaluaciones.forEach(function (e, indice) {
        tabla.innerHTML += `
            <tr>
                <td>${e.correo}</td>
                <td>${e.peso} kg</td>
                <td>${e.estatura} cm</td>
                <td>${e.imc}</td>
                <td>${e.estado}</td>
                <td>
                    <button type="button" class="boton-eliminar" onclick="eliminarEvaluacion(${indice})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

function eliminarEvaluacion(indice) {
    const confirmar = confirm("¿Deseas eliminar este registro de evaluación física?");
    if (!confirmar) return;

    evaluaciones.splice(indice, 1);
    localStorage.setItem("evaluacionesPesoXD", JSON.stringify(evaluaciones));
    mostrarEvaluaciones();
}