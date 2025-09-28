import { Router } from 'express';
import { TransactionController } from './transaction.controller';

const router = Router();

router.post('/', TransactionController.registerTransaction);
router.get('/by-client', TransactionController.getTransactions);

export default router;
