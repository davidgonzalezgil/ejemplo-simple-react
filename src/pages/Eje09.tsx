/*Muestra la prop especial children (tipada con ReactNode), 
* que permite meter cualquier cosa (texto, etiquetas HTML, otros componentes) 
* entre la etiqueta de apertura y cierre de un componente propio.
*/

// ReactNode representa cualquier cosa que React pueda pintar en pantalla
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

function Mensaje({ children }: Props) {
  return <p>{children}</p>;
}

export default function Eje09() {
  return (
    <>
    <Mensaje>
      hola <strong>bro</strong>
    </Mensaje>
    <BotonPeligroso>
      <b>Eliminar cuenta</b>
    </BotonPeligroso>
    <BotonPeligroso> <b>👍</b></BotonPeligroso>
  
  </>
  )
}

// OTRO
function BotonPeligroso ({children}: Props) {
  function manejarPeligro () {
    alert("Cuidado cabron")
  }
  
  return(
    <div>
      <button onClick = {manejarPeligro} className="bg-red-500 text-white">{children}</button>
    </div>
  )
}
