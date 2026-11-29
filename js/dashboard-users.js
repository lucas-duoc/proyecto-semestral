const create_modal = document.getElementById("create-user-modal");
const modify_modal = document.getElementById("modify-user-modal");
const delete_modal = document.getElementById("delete-user-modal");

function setup_modal(open_id, close_id, modal) {
  document.getElementById(open_id).addEventListener("click", function () {
    modal.showModal();
  });

  document.getElementById(close_id).addEventListener("click", function () {
    modal.close();
  });
}

function finish_action(message) {
  alert(message);
  window.location.reload();
}

setup_modal("modal-open-create", "modal-create-button-close", create_modal);
setup_modal("modal-open-update", "modal-modify-button-close", modify_modal);
setup_modal("modal-open-delete", "modal-delete-button-close", delete_modal);

document
  .getElementById("modal-create-button-save")
  .addEventListener("click", function () {
    const email = document.getElementById("user-email-create").value;
    const name = document.getElementById("user-name-create").value;
    const password = document.getElementById("user-password-create").value;

    if (name === "" || email === "" || password === "") {
      alert("Campos no pueden estar vacíos. Intentar nuevamente.");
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

    finish_action("Usuario creado exitosamente.");
  });

document
  .getElementById("modal-modify-button-save")
  .addEventListener("click", function () {
    const email = document.getElementById("user-email-modify").value;
    const new_email = document.getElementById("user-new-email-modify").value;
    const name = document.getElementById("user-name-modify").value;
    const password = document.getElementById("user-password-modify").value;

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

    finish_action("Usuario modificado exitosamente.");
  });

document
  .getElementById("modal-delete-button-save")
  .addEventListener("click", function () {
    const email = document.getElementById("user-email-delete").value;

    if (!find_user(email)) {
      alert("Usuario no registrado. Intentar nuevamente");
      return;
    }

    delete_user(email);
    finish_action("Usuario eliminado exitosamente.");
  });

function render_users_table() {
  const users = get_users();
  const table_body = document.getElementById("users-table-body");

  table_body.innerHTML = "";

  if (users.length === 0) {
    table_body.innerHTML = "<tr><td>No hay usuarios registrados.</td></tr>";
    return;
  }

  users.forEach(function (user) {
    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" +
      user.name +
      "</td><td>" +
      user.email +
      "</td><td>" +
      user.creation_date +
      "</td>";
    table_body.appendChild(row);
  });
}

document.addEventListener("DOMContentLoaded", render_users_table);
