function FormularioDatos({ datos, setDatos, siguiente }) {
  const actualizar = (campo, valor) => {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }));
  };

  const continuar = (e) => {
    e.preventDefault();
    siguiente();
  };

  return (

    <div className="formulario">
      <h2>REGISTRO</h2>

      <form onSubmit={continuar}>
        <div className="grupo">
          <label>IMAGEN</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const archivo = e.target.files?.[0];

              if (archivo) {
                const imagenURL = URL.createObjectURL(archivo);
                actualizar("foto", imagenURL);
              }
            }}
          />
        </div>
        <div className="grupo">
          <label>NOMBRE</label>
          <input type="text" placeholder="Nombre Completo" value=
          {datos.nombre || ""} onChange={(e) => actualizar("nombre", e.target.value)} required />
        </div>

        <div className="grupo">
          <label>EDAD</label>
          <input type="number" placeholder="Edad" value=
          {datos.edad || ""} onChange={(e) => actualizar("edad", e.target.value)} required />
        </div>

        <div className="grupo">
          <label>CIUDAD</label>
          <input type="text" placeholder="Ciudad" value=
          {datos.ciudad || ""} onChange={(e) => actualizar("ciudad", e.target.value)} required />
        </div>
        
        <div className="grupo">
          <label>PROGRAMA</label>
          <input type="text" placeholder="Nombre del Programa" value=
          {datos.programa || ""} onChange={(e) => actualizar("programa", e.target.value)} required />
        </div>

        <div className="grupo">
          <label>CORREO</label>
<<<<<<< HEAD
          <input type="email" placeholder="ejemplo@dominio.com" value=
=======
          <input type="email" placeholder="correo@sena.edu.co" value=
>>>>>>> de1cc478b3416eea5ec58f16cd91f8b5646eaa68
          {datos.correo || ""} onChange={(e) => actualizar("correo", e.target.value)} required />
        </div>

        <div className="grupo">
          <label>FICHA</label>
          <input type="number" placeholder="Ficha" value=
          {datos.ficha || ""} onChange={(e) => actualizar("ficha", e.target.value)} required />
        </div>

        <div className="grupo">
          <label>JORNADA</label>

          <select value={datos.jornada || "Mañana"} onChange={(e) => actualizar("jornada", e.target.value)}>
            <option>Mañana</option>
            <option>Tarde</option>
            <option>Noche</option>
            <option>Mixta</option>
          </select>

        </div>

        <button type="submit">CONTINUAR</button>

      </form>
    </div>
  );
}

export default FormularioDatos;