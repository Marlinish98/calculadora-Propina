import { useState, useEffect} from "react";
import type { propinas, tipoPropinas } from "../interfaces/propinas";

export const Usepropinas = () => {
  const [monto, setMonto] = useState<propinas>({
    montoBase:0,
    propina10: 0,
    propina15: 0,
    propina20: 0,
    total: 0,
  });
  const [inputValue, setInputValue] = useState<string>("");
  const [tipoSeleccionado, setTipoSeleccionado] = useState<tipoPropinas>("propina10");

  const handleChange = (valor: string) => {
    setInputValue(valor);
    
    const montoBase = Number(valor);

    if (isNaN(montoBase) || montoBase < 0) {
      window.alert("Ingrese un numero valido");
      
      return;
    }

    const propina10 = montoBase * 0.10;
    const propina15 = montoBase * 0.15;
    const propina20 = montoBase * 0.20;

   let total = 0;

    if (tipoSeleccionado === "propina10") {
      total = montoBase + propina10;
    } else if (tipoSeleccionado === "propina15") {
      total = montoBase + propina15;
    } else {
      total = montoBase + propina20;
    }

    setMonto({
      montoBase,
      propina10,
      propina15,
      propina20,
      total,
    });
  };
   useEffect(() => {
    const { montoBase, propina10, propina15, propina20 } = monto;

    let total = 0;
    if (tipoSeleccionado === "propina10") total = montoBase + propina10;
    else if (tipoSeleccionado === "propina15") total = montoBase + propina15;
    else total = montoBase + propina20;

    setMonto((prev) => ({ ...prev, total }));
  }, [tipoSeleccionado]);

  return {
    inputValue,
    monto,
    tipoSeleccionado,
    setTipoSeleccionado,
    handleChange,
  };
};
