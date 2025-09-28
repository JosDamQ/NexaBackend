import { Router } from "express";
import { OperationCodeController } from "./operationCode.controller";

const router = Router();

router.get('/', OperationCodeController.getAllOperationCodes);

export default router;