//Saluda2 sea una función flecha con retorno implícito 
// (es decir, quitándole las llaves {} y la palabra return, 
// para dejarlo en una sola línea).

//Añade un tercer componente llamado Despide 
// (tú eliges si función normal o flecha) que devuelva 
// un <p>Adiós</p> y muéstralo debajo de los otros dos en 
// Eje02.

//Crear compinentes
//Clasica
function Saluda() {
  return <div>Hola</div>
}

//funcion flecha
const Saluda2 = () => <div>Hola2</div>

const Despide = () => <p>Adios</p>

export default function Eje02() {
  return (
    <div>
      <Saluda />
      <Saluda2 />
      <Despide></Despide>
    </div>
  )
}