/**
 * Muestra cómo pasar funciones como props desde el componente
 * padre (Eje07) al hijo (MiComponente), para que el hijo decida 
 * cuándo ejecutarla y el padre decida qué hace exactamente.
 */

interface Props {
    mensaje: string
    // recibe un parametro texto de tipo string y devuelve uns string
    addFormatear: (texto: string) => string
}

function MiComponente ({ mensaje, addFormatear }: Props) {
    return (
        <div>
            {addFormatear(mensaje)}
        </div>
    )
}

export default function Eje07 () {

    const todoMayusculas = (texto: string) => texto.toUpperCase()
    const todoMinusculas = (texto: string) => texto.toLowerCase()
    const soloLaPrimeraEnMayuscula = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase()
    const paresEnMayusculas = (texto: string) =>
        texto
            .split("")
            .map((letra, i) => (i % 2 === 0 ? letra.toUpperCase() : letra.toLowerCase()))
            .join("")
    const conExclamaciones = (texto:string) => "¡" + texto + "!"

    return (
        <div className="flex flex-col gap-2">
            <MiComponente mensaje="Me gusta React" addFormatear={todoMayusculas} />
            <MiComponente mensaje="Me gusta React" addFormatear={todoMinusculas} />
            <MiComponente mensaje="Me gusta React" addFormatear={soloLaPrimeraEnMayuscula} />
            <MiComponente mensaje="Me gusta React" addFormatear={paresEnMayusculas} />
            <MiComponente mensaje="Me gusta React" addFormatear={conExclamaciones}></MiComponente>
        </div>
    )
}