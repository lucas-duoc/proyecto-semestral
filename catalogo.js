const INVENTARIO_KEY = "neoGokuFitInventarioV1";
const RESERVAS_KEY = "neoGokuFitReservasV1";

const formulario = document.getElementById("form-reserva");
const campoEmail = document.getElementById("email-reserva");
const campoProducto = document.getElementById("producto-reserva");
const campoCantidad = document.getElementById("cantidad-reserva");
const buscador = document.getElementById("buscar-producto");
const tablaProductos = document.getElementById("tabla-productos");
const tablaReservas = document.getElementById("tabla-reservas");


function cargarProductosDeEjemplo() {
    const inventario = JSON.parse(localStorage.getItem(INVENTARIO_KEY) || "[]");

    if (inventario.length > 0) {
        return;
    }

    const productos = [
        { id: "p001", nombre: "Proteína Whey 1 kg", categoria: "Suplementos", cantidad: 15, precio: 29990, fecha: "2026-11-01" },
        { id: "p002", nombre: "Creatina 300 g", categoria: "Suplementos", cantidad: 12, precio: 19990, fecha: "2026-11-01" },
        { id: "p003", nombre: "Barra de proteína", categoria: "Suplementos", cantidad: 40, precio: 1990, fecha: "2026-11-05" }
    ];

    localStorage.setItem(INVENTARIO_KEY, JSON.stringify(productos));
}


function obtenerInventario() {
    return JSON.parse(localStorage.getItem(INVENTARIO_KEY) || "[]");
}

function obtenerReservas() {
    return JSON.parse(localStorage.getItem(RESERVAS_KEY) || "[]");
}

function obtenerProductosDisponibles() {
    return obtenerInventario().filter(item => item.categoria !== "Máquinas" && item.cantidad > 0);
}


function mostrarProductos() {
    const texto = buscador.value.trim().toLowerCase();
    const productos = obtenerProductosDisponibles().filter(item =>
        item.nombre.toLowerCase().includes(texto)
    );

    tablaProductos.innerHTML = "";

    if (productos.length === 0) {
        tablaProductos.innerHTML = "<tr><td colspan='4'>No hay productos disponibles.</td></tr>";
        return;
    }

    productos.forEach(item => {
        tablaProductos.innerHTML += `
            <tr>
                <td>${item.nombre}</td>
                <td>${item.categoria}</td>
                <td>$${item.precio.toLocaleString("es-CL")}</td>
                <td>${item.cantidad}</td>
            </tr>`;
    });
}

function llenarSelect() {
    campoProducto.innerHTML = "<option value=''>Seleccione un producto</option>";

    obtenerProductosDisponibles().forEach(item => {
        campoProducto.innerHTML += `<option value="${item.id}">${item.nombre}</option>`;
    });
}

function mostrarReservas() {
    const reservas = obtenerReservas();
    tablaReservas.innerHTML = "";

    if (reservas.length === 0) {
        tablaReservas.innerHTML = "<tr><td colspan='5'>No hay reservas todavía.</td></tr>";
        return;
    }

    reservas.forEach(reserva => {
        tablaReservas.innerHTML += `
            <tr>
                <td>${reserva.email}</td>
                <td>${reserva.nombre}</td>
                <td>${reserva.cantidad}</td>
                <td>$${reserva.total.toLocaleString("es-CL")}</td>
                <td><button type="button" onclick="cancelarReserva('${reserva.id}')">Cancelar</button></td>
            </tr>`;
    });
}

function actualizarPantalla() {
    llenarSelect();
    mostrarProductos();
    mostrarReservas();
}


function guardarReserva(event) {
    event.preventDefault();

    const email = campoEmail.value;
    const idProducto = campoProducto.value;
    const cantidad = Number(campoCantidad.value);

    const usuarios = get_user_list();
    const usuarioExiste = usuarios.some(user => user.email === email);
    if (!usuarioExiste) {
        alert("Ese correo no pertenece a un usuario registrado.");
        return;
    }

    if (idProducto === "") {
        alert("Selecciona un producto.");
        return;
    }

    if (!Number.isInteger(cantidad) || cantidad < 1) {
        alert("La cantidad debe ser un número entero mayor a 0.");
        return;
    }

    const inventario = obtenerInventario();
    const producto = inventario.find(item => item.id === idProducto);
    if (cantidad > producto.cantidad) {
        alert("No hay suficiente stock. Disponibles: " + producto.cantidad);
        return;
    }

    producto.cantidad = producto.cantidad - cantidad;
    localStorage.setItem(INVENTARIO_KEY, JSON.stringify(inventario));

    const reservas = obtenerReservas();
    reservas.push({
        id: Date.now().toString(36),
        email: email,
        idProducto: producto.id,
        nombre: producto.nombre,
        cantidad: cantidad,
        total: cantidad * producto.precio
    });
    localStorage.setItem(RESERVAS_KEY, JSON.stringify(reservas));

    alert("Reserva guardada con éxito.");
    formulario.reset();
    campoCantidad.value = 1;
    actualizarPantalla();
}


function cancelarReserva(id) {
    const reservas = obtenerReservas();
    const reserva = reservas.find(r => r.id === id);

    if (!confirm("¿Cancelar la reserva de " + reserva.nombre + "?")) {
        return;
    }

    const inventario = obtenerInventario();
    const producto = inventario.find(item => item.id === reserva.idProducto);
    if (producto) {
        producto.cantidad = producto.cantidad + reserva.cantidad;
        localStorage.setItem(INVENTARIO_KEY, JSON.stringify(inventario));
    }

    const reservasRestantes = reservas.filter(r => r.id !== id);
    localStorage.setItem(RESERVAS_KEY, JSON.stringify(reservasRestantes));

    actualizarPantalla();
}

formulario.addEventListener("submit", guardarReserva);
buscador.addEventListener("input", mostrarProductos);

cargarProductosDeEjemplo();
actualizarPantalla();
