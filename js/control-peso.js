// 1. Obtener elementos del DOM
const formulario = document.getElementById("formulario-peso");
const tabla = document.getElementById("tabla-peso");

// 2. Recuperar registros de evaluaciones guardadas en LocalStorage
let evaluaciones = JSON.parse(localStorage.getItem("evaluacionesPesoXD")) || [];

// 3. Mostrar evaluaciones al cargar la página por primera vez
mostrarEvaluaciones();

// 4. Evento submit
formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    // Obtener valores de los inputs y limpiar espacios
    const correo = document.getElementById("correo-peso").value.trim();
    const peso = document.getElementById("peso-kg").value.trim();
    const estatura = document.getElementById("estatura-cm").value.trim();

    // VALIDACIÓN 1: Verificar que ningún campo esté vacío
    if (!correo || !peso || !estatura) {
        alert("Por favor, completa todos los campos obligatorios.");
        return; // Detiene la ejecución si falta algún campo
    }

    // VALIDACIÓN 2: Comprobar que el correo corresponda a un usuario existente
    if (typeof find_user === "function" && !find_user(correo)) {
        alert("El correo no pertenece a ningún usuario registrado.");
        return;
    }

    // VALIDACIÓN 3: Peso y estatura deben ser valores mayores a cero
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

    // Guardar en el arreglo y actualizar LocalStorage
    evaluaciones.push(nuevaEvaluacion);
    localStorage.setItem("evaluacionesPesoXD", JSON.stringify(evaluaciones));

    alert("Evaluación física registrada con éxito.");

    // Limpiar formulario y refrescar la tabla
    formulario.reset();
    mostrarEvaluaciones();
});

// 5. Funciones auxiliares (Renderizado y Eliminación)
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
