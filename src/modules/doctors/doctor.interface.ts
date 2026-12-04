import { Types } from 'mongoose';

export interface IDoctor {
  _id?: Types.ObjectId;
  name: string;
  specialization: string;
  hospital: string;
  phone: string;
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IDoctorQuery {
  page?: string | number;
  limit?: string | number;
  search?: string;
  specialization?: string;
  hospital?: string;
  startDate?: string;
  endDate?: string;
}
