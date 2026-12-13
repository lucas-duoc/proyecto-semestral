const formulario = document.getElementById("formulario-membresia");
const tabla = document.getElementById("tabla-membresias");

let membresias =
  JSON.parse(localStorage.getItem("membresiasGuardadasXD")) || [];

mostrarMembresias();

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const correo = document.getElementById("correo-usuario").value.trim();
  const plan = document.getElementById("tipo-plan").value;

  if (!correo || !plan) {
    alert("Por favor, completa todos los campos obligatorios.");
    return;
  }

  if (typeof find_user === "function" && !find_user(correo)) {
    alert("El correo no pertenece a ningún usuario registrado.");
    return;
  }

  const nuevaMembresia = {
    correo: correo,
    plan: plan,
  };

  membresias.push(nuevaMembresia);
  localStorage.setItem("membresiasGuardadasXD", JSON.stringify(membresias));

  alert("¡Membresía activada exitosamente!");

  formulario.reset();
  mostrarMembresias();
});

function mostrarMembresias() {
  tabla.innerHTML = "";

  if (membresias.length === 0) {
    tabla.innerHTML =
      "<tr><td colspan='3'>No hay membresías activas.</td></tr>";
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
