import { useState } from "react";

const filas = ["A", "B", "C", "D"];
const asientos = [1, 2, 3, 4, 5];
const ocupadosIniciales = ["A3", "B4", "D2"];
const precioEntrada = 7.5;

export function Eje15Butacas() {
  const [seleccionadas, setSeleccionadas] = useState<string[]>([]);
  const [ocupadas, setOcupadas] = useState<string[]>(ocupadosIniciales);

  const handleClick = (id: string) => {
    if (ocupadas.includes(id)) return;

    if (seleccionadas.includes(id)) {
      setSeleccionadas(seleccionadas.filter((s) => s !== id));
    } else if (seleccionadas.length < 5) {
      setSeleccionadas([...seleccionadas, id]);
    }
  };

  const confirmar = () => {
    setOcupadas([...ocupadas, ...seleccionadas]);
    setSeleccionadas([]);
  };

  return (
    <div className="mx-auto flex max-w-sm flex-col items-center gap-5 rounded-2xl border border-slate-300 bg-white p-6 text-slate-900 shadow-md">
      <h2 className="text-2xl font-bold text-black">Sala de Cine</h2>

      <div className="w-full rounded bg-slate-200 py-1.5 text-xs font-bold tracking-widest text-slate-800">
        PANTALLA
      </div>

      <div className="flex flex-col gap-2">
        {filas.map((fila) => (
          <div key={fila} className="flex gap-2">
            {asientos.map((num) => {
              const id = `${fila}${num}`;
              const esOcupada = ocupadas.includes(id);
              const esSeleccionada = seleccionadas.includes(id);

              let color = "bg-slate-200 text-slate-900 hover:bg-slate-300";
              if (esOcupada) color = "bg-rose-600 text-white cursor-not-allowed";
              else if (esSeleccionada) color = "bg-emerald-600 text-white shadow-sm";

              return (
                <button
                  key={id}
                  onClick={() => handleClick(id)}
                  disabled={esOcupada}
                  className={`h-10 w-10 rounded-t-lg rounded-b-sm text-sm font-bold transition ${color}`}
                >
                  {id}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="w-full rounded-xl border border-slate-200 bg-slate-100 p-3 text-sm text-slate-900">
        <p>
          Seleccionadas ({seleccionadas.length}/5):{" "}
          <span className="font-bold text-black">{seleccionadas.join(", ") || "Ninguna"}</span>
        </p>
        <p className="mt-1 text-base font-bold text-blue-700">
          Total: {(seleccionadas.length * precioEntrada).toFixed(2)} €
        </p>
      </div>

      <div className="flex w-full gap-2">
        <button
          onClick={() => setSeleccionadas([])}
          className="flex-1 rounded-lg bg-slate-300 py-2 text-sm font-bold text-slate-900 transition hover:bg-slate-400"
        >
          Cancelar
        </button>
        <button
          onClick={confirmar}
          className="flex-1 rounded-lg bg-blue-600 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
        >
          Confirmar
        </button>
      </div>
    </div>
  );
}