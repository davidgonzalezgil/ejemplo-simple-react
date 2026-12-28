interface UsuarioProps {
 nombre: string,
 edad:number,
 rol?: "admin" | "editor" | "lector",
 etiquetas:string[]    
}

interface Props {
    color: string,
    size: number,
    activo: boolean,
    dimensiones: number[],
    colorSecundario?: string,
    forma?: "cuadrado" | "rectangulo" | "triangulo"
}

function MiComponente({color, size, activo, dimensiones, colorSecundario, forma = "cuadrado" }: Props) {
   return (
   <div>
    Soy un componente
    de color {color},
    de tamaño {size},
    {activo? "esta activo": "no esta activo"},
    dimensiones {dimensiones[0]} {dimensiones[1]},
    {colorSecundario && <p>De color secundario {colorSecundario}</p>},
    de la forma {forma}
   </div>
   )
}

function Usuario ({nombre, edad, rol = "lector", etiquetas}: UsuarioProps) {
    return (
        <div>
            {nombre},
            tengo {edad} años,
            mi rol es {rol},
            {etiquetas[0]}
        </div>
    )
}

export default function Eje05 () {
     return (
     <div>
        <MiComponente color="Rojo" size={33} activo={false} dimensiones={[34, 67]} />
        <Usuario nombre="David" edad={19} etiquetas={["react", "TS"]} />
    </div>
    )
}