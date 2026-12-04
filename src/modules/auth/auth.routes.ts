import { Router } from 'express';
import { validate } from '../../middlewares/validate.middleware';
import { AuthController } from './auth.controller';
import { AuthValidation } from './auth.validation';

const router = Router();

router.post('/register', validate(AuthValidation.registerValidation), AuthController.registerAdmin);
router.post('/login', validate(AuthValidation.loginValidation), AuthController.loginAdmin);

export const AuthRoutes = router;
