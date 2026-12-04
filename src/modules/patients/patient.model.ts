import mongoose, { Schema } from 'mongoose';
import { IPatient } from './patient.interface';

const patientSchema = new Schema<IPatient>(
  {
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: 'Doctor',
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0 },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
      default: 'Male',
    },
    phone: { type: String, required: true, trim: true },
    condition: {
      type: String,
      enum: ['Stable', 'Critical', 'Recovering', 'Follow-up'],
      default: 'Stable',
      index: true,
    },
    notes: { type: String, trim: true },
    visitDate: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

patientSchema.index({ name: 'text', condition: 'text' });
patientSchema.index({ doctorId: 1, visitDate: -1 });
patientSchema.index({ condition: 1, visitDate: -1 });

export const Patient = mongoose.model<IPatient>('Patient', patientSchema);
