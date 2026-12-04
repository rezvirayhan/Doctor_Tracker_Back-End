import { z } from 'zod';

const createPatientValidation = z.object({
  body: z.object({
    doctorId: z.string().min(1, 'Doctor ID is required'),
    name: z.string().min(2, 'Name must be at least 2 characters'),
    age: z.coerce.number().min(0, 'Age cannot be negative'),
    gender: z.enum(['Male', 'Female', 'Other']).optional(),
    phone: z.string().min(6, 'Phone is required'),
    condition: z.enum(['Stable', 'Critical', 'Recovering', 'Follow-up']),
    notes: z.string().optional(),
    visitDate: z.string().optional(),
  }),
});

const updatePatientValidation = z.object({
  body: z.object({
    doctorId: z.string().optional(),
    name: z.string().min(2).optional(),
    age: z.coerce.number().min(0).optional(),
    gender: z.enum(['Male', 'Female', 'Other']).optional(),
    phone: z.string().min(6).optional(),
    condition: z.enum(['Stable', 'Critical', 'Recovering', 'Follow-up']).optional(),
    notes: z.string().optional(),
    visitDate: z.string().optional(),
  }),
});

export const PatientValidation = {
  createPatientValidation,
  updatePatientValidation,
};
