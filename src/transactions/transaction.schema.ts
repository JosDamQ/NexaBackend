import Ajv, { JSONSchemaType } from "ajv";
import addFormats from "ajv-formats";
import { RegisterTransactionDTO } from "./transaction.types";

const ajv = new Ajv({ allErrors: true });
addFormats(ajv); 

export const registerTransactionSchema: JSONSchemaType<RegisterTransactionDTO> =
  {
    type: "object",
    properties: {
      numeroCuenta: { type: "number" },
      fechaTransaccion: { type: "string", format: "date" },
      monto: { type: "number" },
      codigoOperacion: { type: "number" },
    },
    required: ["numeroCuenta", "fechaTransaccion", "monto", "codigoOperacion"]
  };

export const validateRegisterTransaction = ajv.compile(
  registerTransactionSchema
);
