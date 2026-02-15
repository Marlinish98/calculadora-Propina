export interface propinas{
    montoBase:number ;
    propina10 : number ;
    propina15: number ;
    propina20: number;
    total:number;
}

export type tipoPropinas = keyof Omit<propinas, "total">;