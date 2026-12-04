"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoctorValidation = void 0;
const zod_1 = require("zod");
const createDoctorValidation = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2, 'Doctor name is required'),
        specialization: zod_1.z.string().min(2, 'Specialization is required'),
        hospital: zod_1.z.string().min(2, 'Hospital is required'),
        phone: zod_1.z.string().min(6, 'Phone is required'),
        email: zod_1.z.string().email('Valid email is required'),
    }),
});
const addDoctorPatientValidation = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2, 'Patient name is required'),
        age: zod_1.z.coerce.number().min(0),
        gender: zod_1.z.enum(['Male', 'Female', 'Other']).optional(),
        phone: zod_1.z.string().min(6),
        condition: zod_1.z.enum(['Stable', 'Critical', 'Recovering', 'Follow-up']),
        notes: zod_1.z.string().optional(),
        visitDate: zod_1.z.string().optional(),
    }),
});
exports.DoctorValidation = {
    createDoctorValidation,
    addDoctorPatientValidation,
};
