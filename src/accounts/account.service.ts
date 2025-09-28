import { Account } from "./account.model";
import { AccountPlain } from "./account.types";
import { Client } from "../clients/client.model";
import { Product } from "../products/product.model";

export class AccountService {
  static async getAllAccounts() {
    try {
      // Get accounts with client and product details
      const accounts = await Account.findAll({
        include: [
          { model: Client, attributes: ["nombre_completo"] },
          { model: Product, attributes: ["tipo", "tasa_interes"] },
        ],
        where: { deleted_at: null },
      });

      // Return with the format specified
      return accounts.map((account) => {
        const data = account.get({ plain: true }) as AccountPlain;

        return {
          numero_cuenta: data.numero_cuenta,
          nombre_cliente: data.Client?.nombre_completo || "",
          tipo_cuenta: data.Product?.tipo || "",
          tasa_interes: data.Product?.tasa_interes || 0,
          saldo: data.saldo,
          estatus: data.estatus,
        };
      });
    } catch (error: any) {
      console.error("Error registering transaction:", error);
      return {
        codigo_respuesta: 500,
        mensaje: error.message,
      };
    }
  }
}
