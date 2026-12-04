"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoctorController = void 0;
const doctor_service_1 = require("./doctor.service");
const createDoctor = async (req, res, next) => {
    try {
        const doctor = await doctor_service_1.DoctorService.createDoctor(req.body);
        res.status(201).json({ success: true, data: doctor });
    }
    catch (error) {
        next(error);
    }
};
const getAllDoctors = async (req, res, next) => {
    try {
        const result = await doctor_service_1.DoctorService.getAllDoctors(req.query);
        res.status(200).json({ success: true, ...result });
    }
    catch (error) {
        next(error);
    }
};
const getParamId = (param) => Array.isArray(param) ? param[0] : param;
const updateDoctor = async (req, res, next) => {
    try {
        const id = getParamId(req.params.id);
        if (!id) {
            return res.status(400).json({ success: false, message: 'Invalid doctor ID' });
        }
        const doctor = await doctor_service_1.DoctorService.updateDoctor(id, req.body);
        res.status(200).json({ success: true, data: doctor, message: 'Doctor updated successfully' });
    }
    catch (error) {
        next(error);
    }
};
const deleteDoctor = async (req, res, next) => {
    try {
        const id = getParamId(req.params.id);
        if (!id) {
            return res.status(400).json({ success: false, message: 'Invalid doctor ID' });
        }
        await doctor_service_1.DoctorService.deleteDoctor(id);
        res.status(200).json({ success: true, message: 'Doctor deleted successfully' });
    }
    catch (error) {
        next(error);
    }
};
const getDoctorPatients = async (req, res, next) => {
    try {
        const id = getParamId(req.params.id);
        if (!id) {
            return res.status(400).json({ success: false, message: 'Invalid doctor ID' });
        }
        const result = await doctor_service_1.DoctorService.getDoctorPatients(id);
        res.status(200).json({ success: true, data: result });
    }
    catch (error) {
        next(error);
    }
};
const addPatientUnderDoctor = async (req, res, next) => {
    try {
        const id = getParamId(req.params.id);
        if (!id) {
            return res.status(400).json({ success: false, message: 'Invalid doctor ID' });
        }
        const patient = await doctor_service_1.DoctorService.addPatientUnderDoctor(id, req.body);
        res.status(201).json({ success: true, data: patient });
    }
    catch (error) {
        next(error);
    }
};
const removePatientFromDoctor = async (req, res, next) => {
    try {
        const id = getParamId(req.params.id);
        const patientId = getParamId(req.params.patientId);
        if (!id || !patientId) {
            return res.status(400).json({ success: false, message: 'Invalid doctor ID or patient ID' });
        }
        await doctor_service_1.DoctorService.removePatientFromDoctor(id, patientId);
        res.status(200).json({ success: true, message: 'Patient removed from doctor list' });
    }
    catch (error) {
        next(error);
    }
};
exports.DoctorController = {
    createDoctor,
    getAllDoctors,
    updateDoctor,
    deleteDoctor,
    getDoctorPatients,
    addPatientUnderDoctor,
    removePatientFromDoctor,
};
