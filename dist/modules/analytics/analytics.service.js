"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const doctor_model_1 = require("../doctors/doctor.model");
const patient_model_1 = require("../patients/patient.model");
const getDashboardStats = async (days = 14) => {
    const safeDays = Math.min(Math.max(Number(days) || 14, 1), 90);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - safeDays);
    const [totalDoctors, totalPatients, patientsPerDoctor, dateStats] = await Promise.all([
        doctor_model_1.Doctor.countDocuments(),
        patient_model_1.Patient.countDocuments(),
        patient_model_1.Patient.aggregate([
            {
                $group: {
                    _id: '$doctorId',
                    patientCount: { $sum: 1 },
                },
            },
            {
                $lookup: {
                    from: 'doctors',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'doctor',
                },
            },
            { $unwind: '$doctor' },
            {
                $project: {
                    _id: 0,
                    doctorId: { $toString: '$_id' },
                    doctorName: '$doctor.name',
                    specialization: '$doctor.specialization',
                    patientCount: 1,
                },
            },
            { $sort: { patientCount: -1 } },
        ]),
        patient_model_1.Patient.aggregate([
            { $match: { visitDate: { $gte: startDate } } },
            {
                $group: {
                    _id: {
                        $dateToString: { format: '%Y-%m-%d', date: '$visitDate' },
                    },
                    patients: { $sum: 1 },
                },
            },
            { $sort: { _id: 1 } },
            {
                $project: {
                    _id: 0,
                    date: '$_id',
                    patients: 1,
                },
            },
        ]),
    ]);
    return {
        summary: {
            totalDoctors,
            totalPatients,
        },
        patientsPerDoctor,
        dateStats,
    };
};
exports.AnalyticsService = {
    getDashboardStats,
};
