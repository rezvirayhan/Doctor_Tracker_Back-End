import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env';
import { ApiError } from '../../utils/apiError';
import { IAdmin, ILoginPayload } from './auth.interface';
import { Admin } from './auth.model';

const registerAdmin = async (payload: Partial<IAdmin>) => {
  const existing = await Admin.findOne({ email: payload.email?.toLowerCase() });
  if (existing) {
    throw new ApiError(409, 'Admin already exists');
  }

  const hashedPassword = await bcrypt.hash(payload.password as string, 10);
  const admin = await Admin.create({
    ...payload,
    password: hashedPassword,
  });

  return {
    id: admin._id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  };
};

const loginAdmin = async (payload: ILoginPayload) => {
  const admin = await Admin.findOne({ email: payload.email.toLowerCase() }).select('+password');
  if (!admin) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isMatched = await bcrypt.compare(payload.password, admin.password);
  if (!isMatched) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = jwt.sign({ id: admin._id, email: admin.email, role: admin.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'],
  });

  return {
    token,
    user: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  };
};

export const AuthService = {
  registerAdmin,
  loginAdmin,
};
