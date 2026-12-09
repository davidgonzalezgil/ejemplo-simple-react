import { useState, type FormEvent, type ChangeEvent } from "react"

export default function Eje13() {
    const [name, setName] = useState('David')
    const [enviado, setEnviado] = useState(false)

    function handleSubmit(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault()
        setEnviado(true)
        console.log('Nombre enviado:', name) // Acción al enviar
    }

    function handleChange(evento: ChangeEvent<HTMLInputElement>) {
        setName(evento.target.value)
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Nombre: <input type="text" value={name} onChange={handleChange} />
            </label>
            {enviado && <p>Nombre enviado: {name}</p>}
            <button type="submit">Enviar</button>
        </form> 
    )
}