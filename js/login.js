const login_form = document.getElementById("login-form");

function handle_login(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "" || password === "") {
    alert("Campos no pueden estar vacíos. Intentar nuevamente.");
    return;
  }

  const user = find_user(email);

  if (user.email === "admin@admin") {
    window.location = "dashboard-users.html";
    return;
  }

  if (!user) {
    alert("Correo inválido. Intentar nuevamente.");
    return;
  }

  if (user.password !== password) {
    alert("Contraseña inválida. Intentar nuevamente");
    return;
  }

  window.location = "home.html";
}

login_form.addEventListener("submit", handle_login);
