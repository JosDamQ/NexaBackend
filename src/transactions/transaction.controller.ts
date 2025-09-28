import { Request, Response } from "express";
import { TransactionService } from "./transaction.service";
import { validateRegisterTransaction } from "./transaction.schema";

export class TransactionController {
  static async registerTransaction(req: Request, res: Response) {
    const valid = validateRegisterTransaction(req.body);

    if (!valid) {
      const errors = validateRegisterTransaction.errors?.map((err) => {
        const field =
          err.instancePath.replace("/", "") || err.params.missingProperty;
        return `${field}: ${err.message}`;
      });

      return res.status(400).json({
        codigo_respuesta: 400,
        mensaje: errors,
      });
    }

    const result = await TransactionService.registerTransaction(req.body);

    if (result.codigo_respuesta !== 0) {
      return res
        .status(result.codigo_respuesta === 404 ? 404 : 400)
        .json(result);
    }

    return res.json(result);
  }

  static async getTransactions(req: Request, res: Response) {
    const { codigoCliente, fechaInicio, fechaFin } = req.query;

    const transactions = await TransactionService.getByClient({
      idCliente: Number(codigoCliente),
      fechaInicio: new Date(fechaInicio as string),
      fechaFin: new Date(fechaFin as string),
    });

    if (transactions.length == 0) {
      return res.status(404).json({
        codigo_respuesta: 404,
        descripcion_respuesta: "No transactions found for the given criteria",
        data: [],
      });
    }

    return res.json({
      codigo_respuesta: 0,
      descripcion_respuesta: "OK",
      data: transactions,
    });
  }
}
