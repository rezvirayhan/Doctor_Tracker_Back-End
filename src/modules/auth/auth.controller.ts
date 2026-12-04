import { NextFunction, Request, Response } from 'express';
import { AuthService } from './auth.service';

const registerAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AuthService.registerAdmin(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

const loginAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AuthService.loginAdmin(req.body);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

export const AuthController = {
  registerAdmin,
  loginAdmin,
};
