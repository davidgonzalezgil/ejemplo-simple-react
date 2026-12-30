/**
 * Sirve para convertir arrays de datos (strings u objetos) 
 * en elementos HTML (<li>, tarjetas, filas, etc.) sin escribirlos uno a uno,
 *  usando siempre una key única en cada elemento.
 */

const nombres = ['Daniel', 'Antonio', 'Pepe', 'Marta', 'Angel'];

const asignaturas = [
  { id: 1, nombre: "gestion empresarial", dificultad: 6 },
  { id: 2, nombre: "programacion multimedia", dificultad: 8 },
  { id: 3, nombre: "ingles", dificultad: 0 },
  { id: 4, nombre: "digitalizacion", dificultad: 0 },
  { id: 5, nombre: "servicios", dificultad: 6 },
  { id: 6, nombre: "multimedia", dificultad: 7 },
  { id: 7, nombre: "IPE", dificultad: 0 },
  { id: 8, nombre: "acceso a datos", dificultad: 9 }
];

function Profesores() {
  return (
    <>
      <h2>Lista de profesores</h2>
      <ul>
        {nombres.map((nombre) => (
          <li key={nombre}>{nombre}</li>
        ))}
      </ul>

      <h2>Lista de asignaturas</h2>
      <ul>
        {asignaturas.map((asignatura) => (
          <li
            key={asignatura.id}
            style={{ color: asignatura.dificultad < 5 ? "green" : "blue" }}
          >
            {asignatura.nombre} - dificultad: {asignatura.dificultad}
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Eje10() {
  return <>
  <div>
    <Profesores />
    <CatalogoJuegos></CatalogoJuegos>
  </div>
  </>
}

// OTRO
const juegos = [
  { id: 1, titulo: "Elden Ring", nota: 9.5 },
  { id: 2, titulo: "Cyberpunk 2077", nota: 8.2 },
  { id: 3, titulo: "Gollum", nota: 3.5 },
  { id: 4, titulo: "Hollow Knight", nota: 9.8 },
  { id: 5, titulo: "Redfall", nota: 4.1 },
];

function CatalogoJuegos() {
  return (
    <>
      <h2>JUEGOS</h2>
      <ul>
        {juegos.map((juego) => (
          <li
            key={juego.id}
            style={{ color: juego.nota < 5 ? "red" : "green" }}
          >
            {juego.titulo} - Nota: {juego.nota}
          </li>
        ))}
      </ul>
    </>
  );
}
