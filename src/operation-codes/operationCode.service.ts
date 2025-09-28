import { OperationCode } from "./operationCode.model"

export class OperationCodeService {
    static async getAllOperationCodes() {
        try {
            const operationCodes = await OperationCode.findAll({ where: { deletedAt: null } });
            return {
                codigo_respuesta: 0,
                descripcion_respuesta: "OK",
                data: operationCodes,
            };
        } catch (error: any) {
            console.error("Error fetching operation codes:", error);
            return {
                codigo_respuesta: 500,
                mensaje: error.message,
            };
        }
    }
}