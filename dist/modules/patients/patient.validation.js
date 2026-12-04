"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatientValidation = void 0;
const zod_1 = require("zod");
const createPatientValidation = zod_1.z.object({
    body: zod_1.z.object({
        doctorId: zod_1.z.string().min(1, 'Doctor ID is required'),
        name: zod_1.z.string().min(2, 'Name must be at least 2 characters'),
        age: zod_1.z.coerce.number().min(0, 'Age cannot be negative'),
        gender: zod_1.z.enum(['Male', 'Female', 'Other']).optional(),
        phone: zod_1.z.string().min(6, 'Phone is required'),
        condition: zod_1.z.enum(['Stable', 'Critical', 'Recovering', 'Follow-up']),
        notes: zod_1.z.string().optional(),
        visitDate: zod_1.z.string().optional(),
    }),
});
const updatePatientValidation = zod_1.z.object({
    body: zod_1.z.object({
        doctorId: zod_1.z.string().optional(),
        name: zod_1.z.string().min(2).optional(),
        age: zod_1.z.coerce.number().min(0).optional(),
        gender: zod_1.z.enum(['Male', 'Female', 'Other']).optional(),
        phone: zod_1.z.string().min(6).optional(),
        condition: zod_1.z.enum(['Stable', 'Critical', 'Recovering', 'Follow-up']).optional(),
        notes: zod_1.z.string().optional(),
        visitDate: zod_1.z.string().optional(),
    }),
});
exports.PatientValidation = {
    createPatientValidation,
    updatePatientValidation,
};
