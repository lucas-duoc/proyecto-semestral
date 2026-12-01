document.getElementById("guardar").addEventListener("click", function() {

    let objetivo = document.getElementById("objetivo").value.trim();
    let fecha = document.getElementById("fecha").value;

    // Validación campos vacíos
    if (objetivo === "" || fecha === "") {
        alert("Debes completar todos los campos");
        return;
    }

    // Validación mínimo de caracteres
    if (objetivo.length < 5) {
        alert("El objetivo debe tener mínimo 5 caracteres");
        return;
    }

    // Mostrar los datos en la página
    document.getElementById("mostrarObjetivo").innerText = "Objetivo: " + objetivo;

    document.getElementById("mostrarFecha").innerText = "Fecha límite: " + fecha;

    document.getElementById("resultado").style.display = "block";

});