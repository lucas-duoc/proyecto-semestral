document.getElementById("guardar").addEventListener("click", function () {
  let objetivo = document.getElementById("objetivo").value;
  let fecha = document.getElementById("fecha").value;

  if (objetivo === "" || fecha === "") {
    alert("Debes completar todos los campos");
    return;
  }

  if (objetivo.length < 5) {
    alert("El objetivo debe tener mínimo 5 caracteres");
    return;
  }

  localStorage.setItem("objetivo", objetivo);
  localStorage.setItem("fecha", fecha);

  alert("Objetivo guardado correctamente");
});
