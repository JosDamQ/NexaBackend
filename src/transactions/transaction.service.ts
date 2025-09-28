import { Op } from "sequelize";
import { Transaction } from "./transaction.model";
import { Account } from "../accounts/account.model";
import { Client } from "../clients/client.model";
import {
  RegisterTransactionDTO,
  TransactionFilter,
  TransactionPlain,
} from "./transaction.types";
import { OperationCode } from "../operation-codes/operationCode.model";

export class TransactionService {
  static async registerTransaction({
    numeroCuenta,
    fechaTransaccion,
    monto,
    codigoOperacion,
  }: RegisterTransactionDTO) {
    try {
      // validate if account exists
      const account = await Account.findOne({
        where: { numero_cuenta: numeroCuenta },
      });
      if (!account) {
        return {
          codigo_respuesta: 404,
          mensaje: "Cuenta no encontrada",
        };
      }

      // validate if account is active
      if (account.dataValues.estatus !== "Activa") {
        return {
          codigo_respuesta: 400,
          mensaje: "La cuenta está inactiva",
        };
      }

      // validate if operation code exists
      const operationCode = await OperationCode.findByPk(codigoOperacion);
      if (!operationCode) {
        return {
          codigo_respuesta: 404,
          mensaje: "Código de operación no encontrado",
        };
      }

      // validate balance for debit operations
      if (
        operationCode.dataValues.tipo === "Debito" &&
        account.dataValues.saldo < monto
      ) {
        return {
          codigo_respuesta: 400,
          mensaje: "Saldo insuficiente",
        };
      }

      const fecha = new Date(fechaTransaccion);

      // create transaction
      const transaction = await Transaction.create({
        cuenta_id: account.dataValues.id,
        codigo_operacion_id: codigoOperacion,
        monto,
        fecha_transaccion: fecha,
      });

      // update account balance
      operationCode.dataValues.tipo === "Credito"
        ? account.increment("saldo", { by: monto })
        : account.decrement("saldo", { by: monto });

      await account.save();

      return {
        codigo_respuesta: 0,
        mensaje: "Transacción registrada exitosamente",
        id_transaccion: transaction.id,
      };
    } catch (error: any) {
      console.error("Error registering transaction:", error);
      return {
        codigo_respuesta: 500,
        mensaje: error.message,
      };
    }
  }

  static async getByClient({
    idCliente,
    fechaInicio,
    fechaFin,
  }: TransactionFilter): Promise<TransactionPlain[]> {
    try {
      const clienteExists = await Client.findByPk(idCliente);
      if (!clienteExists) return [];

      const transactions = await Transaction.findAll({
        include: [
          {
            model: Account,
            where: { cliente_id: idCliente, estatus: "Activa" },
            include: [{ model: Client, attributes: ["nombre_completo"] }],
            attributes: ["numero_cuenta"],
          },
          {
            model: OperationCode,
            attributes: ["codigo", "descripcion", "tipo"],
          },
        ],
        where: {
          fecha_transaccion: {
            [Op.gte]: fechaInicio,
            [Op.lte]: fechaFin,
          },
        },
        order: [["fecha_transaccion", "ASC"]],
      });

      if (transactions.length === 0) return [];

      return transactions.map((t) => {
        const data = t.get({ plain: true }) as any;

        return {
          id_transaccion: data.id,
          numero_cuenta: data.Account.numero_cuenta,
          nombre_cliente: data.Account.Client.nombre_completo,
          fecha_transaccion: data.fecha_transaccion,
          monto: Number(data.monto),
          codigo_operacion: data.OperationCode.codigo,
          descripcion_operacion: data.OperationCode.descripcion,
          tipo_operacion: data.OperationCode.tipo,
        } as TransactionPlain;
      });
    } catch (error: any) {
      console.error("Error fetching transactions:", error);
      throw new Error(error.message);
    }
  }
}
