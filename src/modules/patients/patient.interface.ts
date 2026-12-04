import { Types } from 'mongoose';

export type TPatientCondition = 'Stable' | 'Critical' | 'Recovering' | 'Follow-up';
export type TPatientGender = 'Male' | 'Female' | 'Other';

export interface IPatient {
  _id?: Types.ObjectId;
  doctorId: Types.ObjectId | string;
  name: string;
  age: number;
  gender: TPatientGender;
  phone: string;
  condition: TPatientCondition;
  notes?: string;
  visitDate: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IPatientQuery {
  page?: string | number;
  limit?: string | number;
  search?: string;
  condition?: string;
  doctorId?: string;
  startDate?: string;
  endDate?: string;
}
