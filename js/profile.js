function show_profile_info(email) {
  const user = find_user(email);
  const info = document.getElementById("profile-info");

  if (!user) {
    info.textContent = "Usuario no encontrado.";
    return;
  }

  info.textContent =
    "Nombre: " +
    user.name +
    " | Correo: " +
    user.email +
    " | Registro: " +
    user.creation_date;
}

document
  .getElementById("profile-load-button")
  .addEventListener("click", function () {
    const email = document.getElementById("profile-current-email").value;

    if (email === "") {
      alert("Campos no pueden estar vacíos. Intentar nuevamente.");
      return;
    }

    show_profile_info(email);
  });

document
  .getElementById("profile-save-button")
  .addEventListener("click", function () {
    const email = document.getElementById("profile-current-email").value;
    const new_email = document.getElementById("profile-new-email").value;
    const name = document.getElementById("profile-name").value;
    const password = document.getElementById("profile-password").value;

    if (email === "") {
      alert("Campos no pueden estar vacíos. Intentar nuevamente.");
      return;
    }

    if (!find_user(email)) {
      alert("Usuario no registrado. Intentar nuevamente");
      return;
    }

    if (new_email !== "" && find_user(new_email)) {
      alert("Nuevo correo electrónico inválido. Intentar nuevamente");
      return;
    }

    update_user({
      email: email,
      new_email: new_email,
      name: name,
      password: password,
    });

    alert("Perfil actualizado exitosamente.");

    if (new_email !== "") {
      document.getElementById("profile-current-email").value = new_email;
      show_profile_info(new_email);
    } else {
      show_profile_info(email);
    }
  });

document
  .getElementById("profile-delete-button")
  .addEventListener("click", function () {
    const email = document.getElementById("profile-current-email").value;

    if (email === "") {
      alert("Campos no pueden estar vacíos. Intentar nuevamente.");
      return;
    }

    if (!find_user(email)) {
      alert("Usuario no registrado. Intentar nuevamente");
      return;
    }

    delete_user(email);
    alert("Cuenta eliminada exitosamente.");
    window.location = "index.html";
  });
