/*Mini ejercicio para repasar
Sin borrar los 4 botones que ya tienes, añade un 5º y un 6º botón dentro del mismo <div> de Eje06:

Un 5º botón con texto "Alerta Tailwind" usando Tailwind: fondo rojo (bg-red-500), texto blanco (text-white), bordes redondeados (rounded-lg), ancho de 350px y un poco de padding (px-6 py-3).

Un 6º botón con texto "Alerta Objeto" usando un nuevo objeto de estilos llamado EstilosAlerta (tipado con CSSProperties) que tenga fondo amarillo, texto negro, borde sólido negro de 2px (border: "2px solid black") y ancho de 350px.*/

import type { CSSProperties } from "react"

export default function Eje06 () {

    const MisEstilos: CSSProperties = {
        backgroundColor: "green",
        padding: "12px 24px",
        width: "350px",
        color: "black"
    }

    const EstilosAlerta: CSSProperties = {
    backgroundColor: "yellow",
    color: "black",
    width: "350px",
    border: "2px solid black"
}
    return (
        <div className="flex flex-col items-center gap-4">
            <button className="naranja">Usando clases CSS</button>
            <button className="bg-blue-500 px-6 py-3 w-[350px] text-black">Usando clases TAILWIND</button>
            <button style={MisEstilos}>Usando clases objetos de ESTILOS</button>
            <button style={{ backgroundColor: "purple", padding: "12px 24px", width: "350px", color: "black" }}>Usando clases objetos DIRECTOS</button>
            <button className="bg-red-500 text-white rounded-lg w-[350px] px-6 py-3">Alerta Tailwind</button>
            <button style={EstilosAlerta}>Alerta Objeto</button>
        </div>
    )
}