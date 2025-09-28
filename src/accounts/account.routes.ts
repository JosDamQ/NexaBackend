import { Router } from 'express';
import { AccountController } from './account.controller';

const router = Router();

router.get('/', AccountController.getAllAccounts);

export default router;
