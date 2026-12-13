function AppRutinas() {
  const [nombreRutina, setNombreRutina] = React.useState("");
  const [ejercicio, setEjercicio] = React.useState("");
  const [series, setSeries] = React.useState("");
  const [repeticiones, setRepeticiones] = React.useState("");
  const [dia, setDia] = React.useState("");

  const [rutinas, setRutinas] = React.useState(() => {
    return JSON.parse(localStorage.getItem("rutinas")) || [];
  });

  React.useEffect(() => {
    localStorage.setItem("rutinas", JSON.stringify(rutinas));
  }, [rutinas]);

  function agregarRutina(event) {
    event.preventDefault();

    if (nombreRutina.trim() === "") {
      alert("Debe ingresar el nombre de la rutina");
      return;
    }

    if (ejercicio.trim() === "") {
      alert("Debe ingresar un ejercicio");
      return;
    }

    if (series === "" || Number(series) <= 0) {
      alert("Las series deben ser mayores a 0");
      return;
    }

    if (repeticiones === "" || Number(repeticiones) <= 0) {
      alert("Las repeticiones deben ser mayores a 0");
      return;
    }

    if (dia === "") {
      alert("Debe seleccionar un día");
      return;
    }

    const nuevaRutina = {
      nombre: nombreRutina.trim(),
      ejercicio: ejercicio.trim(),
      series: Number(series),
      repeticiones: Number(repeticiones),
      dia: dia,
    };

    setRutinas([...rutinas, nuevaRutina]);

    setNombreRutina("");
    setEjercicio("");
    setSeries("");
    setRepeticiones("");
    setDia("");

    alert("Rutina agregada correctamente");
  }

  function eliminarRutina(indiceEliminar) {
    const confirmar = confirm("¿Está seguro que desea eliminar esta rutina?");
    if (!confirmar) return;

    setRutinas(rutinas.filter((_, indice) => indice !== indiceEliminar));
  }

  return (
    <div>
      <h1>Módulo de Rutinas</h1>

      <form id="formularioRutina" onSubmit={agregarRutina}>
        <div className="campo">
          <label htmlFor="nombreRutina">Nombre de la rutina</label>
          <input
            type="text"
            id="nombreRutina"
            placeholder="Ej: Pecho y tríceps"
            value={nombreRutina}
            onChange={(e) => setNombreRutina(e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="ejercicio">Ejercicio</label>
          <input
            type="text"
            id="ejercicio"
            placeholder="Ej: Press banca"
            value={ejercicio}
            onChange={(e) => setEjercicio(e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="series">Series</label>
          <input
            type="number"
            id="series"
            placeholder="Ej: 4"
            value={series}
            onChange={(e) => setSeries(e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="repeticiones">Repeticiones</label>
          <input
            type="number"
            id="repeticiones"
            placeholder="Ej: 10"
            value={repeticiones}
            onChange={(e) => setRepeticiones(e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="dia">Día de entrenamiento</label>
          <select id="dia" value={dia} onChange={(e) => setDia(e.target.value)}>
            <option value="">Seleccione un día</option>
            <option value="Lunes">Lunes</option>
            <option value="Martes">Martes</option>
            <option value="Miércoles">Miércoles</option>
            <option value="Jueves">Jueves</option>
            <option value="Viernes">Viernes</option>
            <option value="Sábado">Sábado</option>
            <option value="Domingo">Domingo</option>
          </select>
        </div>

        <button type="submit">Agregar rutina</button>
      </form>

      <h2>Rutinas registradas</h2>

      <table>
        <thead>
          <tr>
            <th>Rutina</th>
            <th>Ejercicio</th>
            <th>Series</th>
            <th>Repeticiones</th>
            <th>Día</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody id="tablaRutinas">
          {rutinas.map((rutina, indice) => (
            <tr key={indice}>
              <td>{rutina.nombre}</td>
              <td>{rutina.ejercicio}</td>
              <td>{rutina.series}</td>
              <td>{rutina.repeticiones}</td>
              <td>{rutina.dia}</td>
              <td>
                <button
                  type="button"
                  className="botonEliminar"
                  onClick={() => eliminarRutina(indice)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppRutinas />);
