import { useState } from "react";

function FormularioAcademico({ datos, setDatos, siguiente, anterior }) {

  const [nuevoCurso, setNuevoCurso] = useState("");

  const actualizar = (campo, valor) => {
    setDatos((anterior) => ({
      ...anterior,
      [campo]: valor
    }));
  };

  const agregarCurso = () => {
    if (!nuevoCurso.trim()) {
<<<<<<< HEAD
      alert("El Nombre No Puede Estar Vacío");
=======
      alert("Nombre del Curso No Puede Estar Vacío");
>>>>>>> de1cc478b3416eea5ec58f16cd91f8b5646eaa68
      return;
    }

    setDatos((anterior) => ({
      ...anterior,
      cursos: [...(anterior.cursos || []), nuevoCurso.trim()]
    }));

    setNuevoCurso("");
  };

  const eliminarCurso = (indice) => {
    setDatos((anterior) => ({
      ...anterior,
      cursos: anterior.cursos.filter((_, i) => i !== indice)
    }));
  };

  const continuar = (e) => {
    e.preventDefault();

<<<<<<< HEAD
    alert("Información Académica Guardada");
=======
    alert("Información académica guardada");
>>>>>>> de1cc478b3416eea5ec58f16cd91f8b5646eaa68

    if (siguiente) {
      siguiente();
    }
  };

  return (

    <div className="formulario">
      <h2>ACADÉMICO</h2>

      <form onSubmit={continuar}>
        <div className="grupo">

          <label>NIVEL</label>
          <select
            value={datos.nivel || "Técnico"}
            onChange={(e) =>
              actualizar("nivel", e.target.value)
            }
          >
            <option>Técnico</option>
            <option>Tecnólogo</option>
            <option>Profesional</option>
          </select>
          
        </div>

        <div className="grupo">
          <label>TÍTULO</label>

          <input
            type="text"
            placeholder="Titulo Obtenido"
            value={datos.titulo || ""}
            onChange={(e) =>
              actualizar("titulo", e.target.value)
            }
          />
        </div>

        <div className="grupo cursos">

          <label>CURSOS</label>

          <div className="agregar-curso">

            <input
              type="text"
              placeholder="Cursos Realizados"
              value={nuevoCurso}
              onChange={(e) =>
                setNuevoCurso(e.target.value)
              }
            />

            <button
              type="button"
              onClick={agregarCurso}
            >
              AGREGAR
            </button>

          </div>

          <div className="lista-cursos">

            {(datos.cursos || []).map((curso, indice) => (

              <div
                className="curso-item"
                key={indice}
              >

                <span>
                  ✓ {curso}
                </span>

                <button
                  type="reset"
                  onClick={() =>
                    eliminarCurso(indice)
                  }
                >
                  ELIMINAR
                </button>

              </div>

            ))}

          </div>

        </div>

        <div className="grupo">
          <label>INSTITUCIÓN</label>

          <input
            type="text"
            placeholder="Nombre de la Institución"
            value={datos.institucion || ""}
            onChange={(e) =>
              actualizar("institucion", e.target.value)
            }
          />
        </div>

        <div className="grupo">
          <label>GRADUACIÓN</label>

          <input
            type="number"
            placeholder="Año"
            value={datos.graduacion || ""}
            onChange={(e) =>
              actualizar("graduacion", e.target.value)
            }
          />
        </div>

        <button
          type="button"
          onClick={anterior}
        >
          ANTERIOR  
        </button>

        <button type="submit">
          CONTINUAR
        </button>

      </form>

    </div>
  );
}

export default FormularioAcademico;
