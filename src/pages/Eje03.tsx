const Admin = () => <p>Soy el panel del admin</p>
const Invitado = () => <p>Soy el panel del invitado</p>

export default function Eje03 () {
    const isAdmin = false
    return isAdmin ? <Admin /> : <Invitado />
}