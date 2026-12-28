//En lugar de mostrar solo "Hola", muestre "Hola, Manolo" 
//sando la prop que le pasa Eje01 (recuerda cómo se accede
//a las props dentro de una clase).

//Añade una nueva prop opcional o obligatoria llamada edad 
//(de tipo number) a la interfaz Props, pásale un valor 
//desde Eje01 y muéstrala debajo en un párrafo <p>.

import { Component } from "react";
interface Props {
    nombre:string,
    edad: number
}

class Saluda extends Component <Props>{
  render() {
    return (
      <div>
        <div>Hola, {this.props.nombre}</div>
        <p>Tienes {this.props.edad} años </p>
      </div>
    )
  }
}

export default function Eje01() {
  return (
    <div>
      <Saluda nombre="Manolo" edad={25}/>
    </div>
  );
}