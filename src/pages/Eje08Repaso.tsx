import { useState } from "react"

export function ControlVolumen () {
    const [volumen, setVolumen] = useState<number>(5)

    function subir () {
        setVolumen(prev => prev +1)
    }

    function bajar () {
        setVolumen(prev => prev -1)
    }

    return (
        <>
            <p>Volumen actual: {volumen}</p>
            <button onClick={subir}>Esto sube</button>
            <button onClick={bajar}>Esto baja</button>
        </>
    )
}

export default function Eje08Repaso () {
    return (
        <div>
            <ControlVolumen />
        </div>
    )
}