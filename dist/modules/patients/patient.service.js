"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatientService = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const apiError_1 = require("../../utils/apiError");
const doctor_model_1 = require("../doctors/doctor.model");
const patient_model_1 = require("./patient.model");
const createPatient = async (payload) => {
    const doctorExists = await doctor_model_1.Doctor.findById(payload.doctorId);
    if (!doctorExists) {
        throw new apiError_1.ApiError(404, 'Assigned doctor not found');
    }
    const patient = await patient_model_1.Patient.create({
        ...payload,
        visitDate: payload.visitDate ? new Date(payload.visitDate) : new Date(),
    });
    return patient.populate('doctorId', 'name specialization hospital');
};
const getAllPatients = async (params) => {
    const page = Math.max(Number(params.page) || 1, 1);
    const limit = Math.min(Math.max(Number(params.limit) || 10, 1), 100);
    const skip = (page - 1) * limit;
    const filter = {};
    if (params.condition) {
        filter.condition = params.condition;
    }
    if (params.doctorId && mongoose_1.default.Types.ObjectId.isValid(params.doctorId)) {
        filter.doctorId = new mongoose_1.default.Types.ObjectId(params.doctorId);
    }
    if (params.startDate || params.endDate) {
        filter.visitDate = {};
        if (params.startDate) {
            filter.visitDate.$gte = new Date(params.startDate);
        }
        if (params.endDate) {
            filter.visitDate.$lte = new Date(params.endDate);
        }
    }
    if (params.search && params.search.trim()) {
        const regex = new RegExp(params.search.trim(), 'i');
        filter.$or = [{ name: regex }, { phone: regex }, { condition: regex }];
    }
    const [patients, total] = await Promise.all([
        patient_model_1.Patient.find(filter)
            .populate('doctorId', 'name specialization hospital')
            .sort({ visitDate: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),
        patient_model_1.Patient.countDocuments(filter),
    ]);
    return {
        data: patients,
        meta: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};
const getSinglePatient = async (id) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
        throw new apiError_1.ApiError(400, 'Invalid patient ID');
    }
    const patient = await patient_model_1.Patient.findById(id)
        .populate('doctorId', 'name specialization hospital')
        .lean();
    if (!patient) {
        throw new apiError_1.ApiError(404, 'Patient not found');
    }
    return patient;
};
const updatePatient = async (id, payload) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
        throw new apiError_1.ApiError(400, 'Invalid patient ID');
    }
    if (payload.doctorId) {
        const doctorExists = await doctor_model_1.Doctor.findById(payload.doctorId);
        if (!doctorExists) {
            throw new apiError_1.ApiError(404, 'Assigned doctor not found');
        }
    }
    const updated = await patient_model_1.Patient.findByIdAndUpdate(id, {
        ...payload,
        ...(payload.visitDate ? { visitDate: new Date(payload.visitDate) } : {}),
    }, { new: true, runValidators: true }).populate('doctorId', 'name specialization hospital');
    if (!updated) {
        throw new apiError_1.ApiError(404, 'Patient not found');
    }
    return updated;
};
const deletePatient = async (id) => {
    if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
        throw new apiError_1.ApiError(400, 'Invalid patient ID');
    }
    const deleted = await patient_model_1.Patient.findByIdAndDelete(id);
    if (!deleted) {
        throw new apiError_1.ApiError(404, 'Patient not found');
    }
    return deleted;
};
exports.PatientService = {
    createPatient,
    getAllPatients,
    getSinglePatient,
    updatePatient,
    deletePatient,
};
