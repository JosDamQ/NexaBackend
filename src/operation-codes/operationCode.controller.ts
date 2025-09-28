import { Request, Response } from "express";
import { OperationCodeService } from "./operationCode.service";

export class OperationCodeController {
    static async getAllOperationCodes(req: Request, res: Response) {
        const operationCodes = await OperationCodeService.getAllOperationCodes();
        return res.status(200).json(operationCodes);
    }
}