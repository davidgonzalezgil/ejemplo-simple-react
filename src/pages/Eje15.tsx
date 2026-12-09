import { useOnlineStatus } from "../hooks/useOnlineStatus";

export function Eje15() {
    const isOnline = useOnlineStatus();

    return (
        <div className="mx-auto p-4 border rounded max-w-sm">
            <h2 className="text-lg font-bold mb-2">Estado de la red</h2>
            {isOnline ? (
                <p className="text-green-600 font-semibold">
                    🟢 Conectado a internet
                </p>
            ) : (
                <p className="text-red-600 font-semibold">
                    🔴 Sin conexión a internet
                </p>
            )}
        </div>
    );
}