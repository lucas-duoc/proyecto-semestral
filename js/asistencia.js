const CLAVE_ASISTENCIAS = "asistenciasLocalStorageXD";

function obtenerAsistencias() {
  const datos = localStorage.getItem(CLAVE_ASISTENCIAS);
  return datos ? JSON.parse(datos) : [];
}

function guardarAsistencias(lista) {
  localStorage.setItem(CLAVE_ASISTENCIAS, JSON.stringify(lista));
}

function mostrarAsistencias() {
  const asistencias = obtenerAsistencias();
  const tabla = document.getElementById("tabla-asistencias");
  tabla.innerHTML = "";

  if (asistencias.length === 0) {
    tabla.innerHTML =
      "<tr><td colspan='4'>No hay asistencias registradas.</td></tr>";
    return;
  }

  asistencias.forEach(function (registro, indice) {
    tabla.innerHTML += `
      <tr>
        <td>${registro.nombre}</td>
        <td>${registro.correo}</td>
        <td>${registro.fechaHora}</td>
        <td>
          <button type="button" onclick="eliminarAsistencia(${indice})">
            Eliminar
          </button>
        </td>
      </tr>
    `;
  });
}

function eliminarAsistencia(indice) {
  if (!confirm("¿Eliminar este registro de asistencia?")) {
    return;
  }

  const asistencias = obtenerAsistencias();
  asistencias.splice(indice, 1);
  guardarAsistencias(asistencias);
  mostrarAsistencias();
}

document
  .getElementById("boton-registrar")
  .addEventListener("click", function () {
    const campoCorreo = document.getElementById("correo-asistencia");
    const correo = campoCorreo.value.trim();

    if (correo === "") {
      alert("El correo no puede estar vacío.");
      return;
    }

    const usuario = find_user(correo);
    if (!usuario) {
      alert("Usuario no registrado.");
      return;
    }

    const asistencias = obtenerAsistencias();
    asistencias.push({
      nombre: usuario.name,
      correo: usuario.email,
      fechaHora: new Date().toLocaleString("es-CL"),
    });

    guardarAsistencias(asistencias);
    alert("Asistencia registrada.");

    campoCorreo.value = "";
    mostrarAsistencias();
  });

document.addEventListener("DOMContentLoaded", mostrarAsistencias);
