// get_users(): devuelve el arreglo de usuarios guardados o [] si no hay datos.
// save_users(user_list): guarda el arreglo completo de usuarios en localStorage.
// find_user(email): busca y devuelve el usuario que coincida con el correo, o undefined si no existe.
// add_user(user_data): agrega un nuevo objeto de usuario ({ name, email, password, creation_date }) y guarda la lista.
// update_user(updated_data): actualiza name, password o email (usando new_email) del usuario identificado por email si existe.
// delete_user(email): elimina de la lista al usuario que coincida con el correo y guarda el cambio.

const db_key = "userLocalStorageXD";

function get_users() {
  const raw_data = localStorage.getItem(db_key);
  if (!raw_data) {
    return [];
  }
  return JSON.parse(raw_data);
}

function save_users(user_list) {
  localStorage.setItem(db_key, JSON.stringify(user_list));
}

function find_user(email) {
  return get_users().find((user) => user.email === email);
}

function add_user(user_data) {
  const user_list = get_users();
  user_list.push(user_data);
  save_users(user_list);
}

function update_user(updated_data) {
  const user_list = get_users();
  const user_index = user_list.findIndex(
    (user) => user.email === updated_data.email,
  );

  if (user_index === -1) {
    return;
  }

  if (updated_data.new_email !== "") {
    user_list[user_index].email = updated_data.new_email;
  }

  if (updated_data.name !== "") {
    user_list[user_index].name = updated_data.name;
  }

  if (updated_data.password !== "") {
    user_list[user_index].password = updated_data.password;
  }

  save_users(user_list);
}

function delete_user(email) {
  const filtered_users = get_users().filter((user) => user.email !== email);
  save_users(filtered_users);
}

if (!find_user("admin@admin")) {
  add_user({
    name: "Admin",
    email: "admin@admin",
    password: "admin",
    creation_date: new Date(),
  });
}
