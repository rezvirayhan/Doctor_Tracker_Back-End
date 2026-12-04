import { z } from 'zod';

const createDoctorValidation = z.object({
  body: z.object({
    name: z.string().min(2, 'Doctor name is required'),
    specialization: z.string().min(2, 'Specialization is required'),
    hospital: z.string().min(2, 'Hospital is required'),
    phone: z.string().min(6, 'Phone is required'),
    email: z.string().email('Valid email is required'),
  }),
});

const addDoctorPatientValidation = z.object({
  body: z.object({
    name: z.string().min(2, 'Patient name is required'),
    age: z.coerce.number().min(0),
    gender: z.enum(['Male', 'Female', 'Other']).optional(),
    phone: z.string().min(6),
    condition: z.enum(['Stable', 'Critical', 'Recovering', 'Follow-up']),
    notes: z.string().optional(),
    visitDate: z.string().optional(),
  }),
});

export const DoctorValidation = {
  createDoctorValidation,
  addDoctorPatientValidation,
};
