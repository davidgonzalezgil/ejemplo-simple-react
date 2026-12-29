/**
 * Introduce el estado (useState) para que un componente 
 * recuerde datos entre renderizados y vuelva a pintarse 
 * automáticamente en pantalla cada vez que ese dato cambia.
 */

import { useState } from "react"

//importante 
function MiBoton (){
    //let contador = 0

    // devuelve un array de 2 cosas que desestruvturamos
    // contador --> el valor actual para leerlo 
    // setcontador --> la unica funcion para cambiar ese valor y avisar a react que repinte la pantalla
    const [contador, setContador] = useState<number>(2)
    
    function hacerAlgo () {
        //contador++
        // prev -- valor mas reciente
        // prev + 1 --> devuelve el nuevo
        setContador(prev => prev + 1)
        console.log("el contador es: ", contador)
    }

    return <button onClick={hacerAlgo} className="border p-2 bg-amber-200 rounded-2xl text-black">Hola, soy un botón {contador}</button>
}

function Interruptor () {
    const [encendido, setEcendido] = useState<boolean>(false)

    function clickar() {
        setEcendido(prev => !prev)
    }

    return (
        <button onClick={clickar}>
            {encendido ? "Encendido" : "Apgado"}
        </button>
    )
}

export default function Eje08 () {
    return (
        <div>
            <MiBoton />
            <Interruptor />
        </div>
    )
}