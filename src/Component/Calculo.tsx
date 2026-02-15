import { Usepropinas } from "../hooks/Usepropinas";
import Inputs from "./Inputs";

const Calculo: React.FC = () => {
    const { monto, inputValue,tipoSeleccionado, setTipoSeleccionado, handleChange } = Usepropinas();

    return (
        <div className="min-h-screen p-6 sm:p-10 font-sans flex flex-col gap-4 items-center justify-center">
            <div className="p-1 space-y-1">
                <h1 className="text-center text-4xl font-bold">Calculadora</h1>
                <h1 className="text-center text-4xl font-bold">de Propina 💰</h1>
            </div>

            <div className="text-center ">
                <Inputs
                    label="Ingrese el total de la Factura"
                    value={inputValue}
                    onChange={handleChange}
                />
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 space-y-2 shadow-inner w-80 flex justify-between">
                <button
                    className={`p-3 rounded-full text-white ${tipoSeleccionado === "propina10" ? "bg-green-800" : "bg-gray-400"
                        }`}
                    onClick={() => setTipoSeleccionado("propina10")}
                >
                    10%
                </button>
                <button
                    className={`p-3 rounded-full text-white ${tipoSeleccionado === "propina15" ? "bg-red-800" : "bg-gray-400"
                        }`}
                    onClick={() => setTipoSeleccionado("propina15")}
                >
                    15%
                </button>
                <button
                    className={`p-3 rounded-full text-white ${tipoSeleccionado === "propina20" ? "bg-blue-800" : "bg-gray-400"
                        }`}
                    onClick={() => setTipoSeleccionado("propina20")}
                >
                    20%
                </button>
            </div>

            <div className="bg-slate-200 rounded-2xl p-4 space-y-2 shadow-inner w-80">
                <div className="flex justify-between text-base">
                    <span>Propina</span>
                    <span>L{" "}
                        {tipoSeleccionado === "propina10"
                            ? monto.propina10.toFixed(2)
                            : tipoSeleccionado === "propina15"
                                ? monto.propina15.toFixed(2)
                                : monto.propina20.toFixed(2)}
                    </span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                    <span>Total a pagar</span>
                    <span>L {monto.total.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
};

export default Calculo;
