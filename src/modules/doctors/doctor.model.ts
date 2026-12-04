import mongoose, { Schema } from 'mongoose';
import { IDoctor } from './doctor.interface';

const doctorSchema = new Schema<IDoctor>(
  {
    name: { type: String, required: true, trim: true, index: true },
    specialization: { type: String, required: true, trim: true, index: true },
    hospital: { type: String, required: true, trim: true, index: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, unique: true, trim: true },
  },
  { timestamps: true }
);

doctorSchema.index({ name: 'text', specialization: 'text', hospital: 'text', email: 'text' });
doctorSchema.index({ specialization: 1, createdAt: -1 });

export const Doctor = mongoose.model<IDoctor>('Doctor', doctorSchema);
