export type AccountPlain = {
  numero_cuenta: number;
  estatus: string;
  saldo: number;
  Client?: {
    nombre_completo: string;
  };
  Product?: {
    tipo: string;
    tasa_interes: number;
  };
};