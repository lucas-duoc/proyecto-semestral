const register_form = document.getElementById("register-form");

function handle_register(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirm_password = document.getElementById("confirm-password").value;

  if (
    name === "" ||
    email === "" ||
    password === "" ||
    confirm_password === ""
  ) {
    alert("Campos no pueden estar vacíos. Intentar nuevamente.");
    return;
  }

  if (password !== confirm_password) {
    alert("Contraseñas no son iguales. Intentar nuevamente.");
    return;
  }

  if (find_user(email)) {
    alert("Correo electrónico inválido. Intentar nuevamente.");
    return;
  }

  add_user({
    name: name,
    email: email,
    password: password,
    creation_date: new Date(),
  });

  window.location = "login.html";
}

register_form.addEventListener("submit", handle_register);
