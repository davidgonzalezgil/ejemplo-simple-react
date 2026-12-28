const AvisoCarrito = () => <p>Tienes productos en tu carrito</p>

export default function Eje04() {
    const numProductos: number = 3
    return numProductos > 0 && <AvisoCarrito />
}