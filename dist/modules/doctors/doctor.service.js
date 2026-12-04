"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoctorService = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const apiError_1 = require("../../utils/apiError");
const patient_model_1 = require("../patients/patient.model");
const doctor_model_1 = require("./doctor.model");
function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
const createDoctor = async (payload) => {
    const existing = await doctor_model_1.Doctor.findOne({ email: payload.email?.toLowerCase() });
    if (existing) {
        throw new apiError_1.ApiError(409, 'Doctor with this email already exists');
    }
    return doctor_model_1.Doctor.create(payload);
};
const getAllDoctors = async (params) => {
    const page = Math.max(Number(params.page) || 1, 1);
    const limit = Math.min(Math.max(Number(params.limit) || 10, 1), 100);
    const skip = (page - 1) * limit;
    const andConditions = [];
    if (params.specialization && String(params.specialization).trim()) {
        const safeSpec = escapeRegex(String(params.specialization).trim());
        andConditions.push({
            specialization: new RegExp(safeSpec, 'i'),
        });
    }
    if (params.hospital && String(params.hospital).trim()) {
        const safeHospital = escapeRegex(String(params.hospital).trim());
        andConditions.push({
            hospital: new RegExp(safeHospital, 'i'),
        });
    }
    if (params.startDate || params.endDate) {
        const dateFilter = {};
        if (params.startDate) {
            dateFilter.$gte = new Date(`${params.startDate}T00:00:00.000Z`);
        }
        if (params.endDate) {
            dateFilter.$lte = new Date(`${params.endDate}T23:59:59.999Z`);
        }
        andConditions.push({ createdAt: dateFilter });
    }
    if (params.search && String(params.search).trim()) {
        const safeSearch = escapeRegex(String(params.search).trim());
        const regex = new RegExp(safeSearch, 'i');
        andConditions.push({
            $or: [
                { name: regex },
                { specialization: regex },
                { hospital: regex },
                { email: regex },
                { phone: regex },
            ],
        });
    }
    const filter = andConditions.length > 0 ? { $and: andConditions } : {};
    const [doctors, total] = await Promise.all([
        doctor_model_1.Doctor.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
        doctor_model_1.Doctor.countDocuments(filter),
    ]);
    return {
        data: doctors,
        meta: {
            total,
            page,
            limit,
            totalPages: Math.max(Math.ceil(total / limit), 1),
        },
    };
};
const updateDoctor = async (doctorId, payload) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(doctorId)) {
        throw new apiError_1.ApiError(400, 'Invalid doctor ID');
    }
    if (payload.email) {
        const duplicate = await doctor_model_1.Doctor.findOne({
            email: payload.email.toLowerCase(),
            _id: { $ne: doctorId },
        });
        if (duplicate) {
            throw new apiError_1.ApiError(409, 'Another doctor already uses this email');
        }
    }
    const updatedDoctor = await doctor_model_1.Doctor.findByIdAndUpdate(doctorId, { $set: payload }, { new: true, runValidators: true }).lean();
    if (!updatedDoctor) {
        throw new apiError_1.ApiError(404, 'Doctor not found');
    }
    return updatedDoctor;
};
const deleteDoctor = async (doctorId) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(doctorId)) {
        throw new apiError_1.ApiError(400, 'Invalid doctor ID');
    }
    const deletedDoctor = await doctor_model_1.Doctor.findByIdAndDelete(doctorId).lean();
    if (!deletedDoctor) {
        throw new apiError_1.ApiError(404, 'Doctor not found');
    }
    await patient_model_1.Patient.deleteMany({ doctorId });
    return deletedDoctor;
};
const getDoctorPatients = async (doctorId) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(doctorId)) {
        throw new apiError_1.ApiError(400, 'Invalid doctor ID');
    }
    const doctor = await doctor_model_1.Doctor.findById(doctorId).lean();
    if (!doctor) {
        throw new apiError_1.ApiError(404, 'Doctor not found');
    }
    const patients = await patient_model_1.Patient.find({ doctorId }).sort({ visitDate: -1 }).lean();
    return { doctor, patients };
};
const addPatientUnderDoctor = async (doctorId, payload) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(doctorId)) {
        throw new apiError_1.ApiError(400, 'Invalid doctor ID');
    }
    const doctor = await doctor_model_1.Doctor.findById(doctorId);
    if (!doctor) {
        throw new apiError_1.ApiError(404, 'Doctor not found');
    }
    return patient_model_1.Patient.create({
        ...payload,
        doctorId,
        visitDate: payload.visitDate ? new Date(payload.visitDate) : new Date(),
    });
};
const removePatientFromDoctor = async (doctorId, patientId) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(doctorId) || !mongoose_1.default.Types.ObjectId.isValid(patientId)) {
        throw new apiError_1.ApiError(400, 'Invalid ID');
    }
    const deleted = await patient_model_1.Patient.findOneAndDelete({ _id: patientId, doctorId });
    if (!deleted) {
        throw new apiError_1.ApiError(404, 'Patient not found under this doctor');
    }
    return deleted;
};
exports.DoctorService = {
    createDoctor,
    getAllDoctors,
    updateDoctor,
    deleteDoctor,
    getDoctorPatients,
    addPatientUnderDoctor,
    removePatientFromDoctor,
};
