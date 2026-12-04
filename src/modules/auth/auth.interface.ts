import { Types } from 'mongoose';

export interface IAdmin {
  _id?: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: 'admin';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ILoginPayload {
  email: string;
  password: string;
}
