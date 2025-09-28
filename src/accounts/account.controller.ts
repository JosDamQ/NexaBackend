import { Request, Response } from "express";
import { AccountService } from "./account.service";

export class AccountController {
  static async getAllAccounts(req: Request, res: Response) {
    const accounts = await AccountService.getAllAccounts();
    return res.status(200).json(accounts);
  }
}
