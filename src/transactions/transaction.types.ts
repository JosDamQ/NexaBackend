export interface RegisterTransactionDTO {
  numeroCuenta: number;
  fechaTransaccion: string;
  monto: number;
  codigoOperacion: number;
}

export interface TransactionFilter {
  idCliente: number;
  fechaInicio: Date;
  fechaFin: Date;
}

export type TransactionPlain = {
  id_transaccion: number;
  numero_cuenta: number;
  nombre_cliente: string;
  fecha_transaccion: Date;
  monto: number;
  codigo_operacion: number;
  descripcion_operacion: string;
  tipo_operacion: "Debito" | "Credito";
};