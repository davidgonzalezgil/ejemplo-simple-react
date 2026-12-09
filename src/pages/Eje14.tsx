import { useCounter } from "../hooks/useCounter";

export function Eje14() {
    const { cont, increment, decrement, reset } = useCounter(0);

    return (
        <div className="space-x-2">
            <p className="mb-2">Contador: {cont}</p>
            <button 
                className="bg-blue-500 text-white px-4 py-2 rounded" 
                onClick={increment}
            >
                Incrementar
            </button>
            <button 
                className="bg-red-500 text-white px-4 py-2 rounded" 
                onClick={decrement}
            >
                Decrementar
            </button>
            <button 
                className="bg-gray-500 text-white px-4 py-2 rounded" 
                onClick={reset}
            >
                Reiniciar
            </button>
        </div>
    );
}