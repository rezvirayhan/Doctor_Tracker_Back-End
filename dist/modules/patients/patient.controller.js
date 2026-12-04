"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatientController = void 0;
const patient_service_1 = require("./patient.service");
const createPatient = async (req, res, next) => {
    try {
        const patient = await patient_service_1.PatientService.createPatient(req.body);
        res.status(201).json({ success: true, data: patient });
    }
    catch (error) {
        next(error);
    }
};
const getAllPatients = async (req, res, next) => {
    try {
        const result = await patient_service_1.PatientService.getAllPatients(req.query);
        res.status(200).json({ success: true, ...result });
    }
    catch (error) {
        next(error);
    }
};
const getSinglePatient = async (req, res, next) => {
    try {
        const idParam = req.params.id;
        const id = Array.isArray(idParam) ? idParam[0] : idParam;
        if (!id) {
            return res.status(400).json({ success: false, message: 'Invalid patient ID' });
        }
        const patient = await patient_service_1.PatientService.getSinglePatient(id);
        res.status(200).json({ success: true, data: patient });
    }
    catch (error) {
        next(error);
    }
};
const updatePatient = async (req, res, next) => {
    try {
        const idParam = req.params.id;
        const id = Array.isArray(idParam) ? idParam[0] : idParam;
        if (!id || typeof id !== 'string') {
            return res.status(400).json({ success: false, message: 'Invalid patient ID' });
        }
        const patient = await patient_service_1.PatientService.updatePatient(id, req.body);
        res.status(200).json({ success: true, data: patient });
    }
    catch (error) {
        next(error);
    }
};
const getParamId = (param) => Array.isArray(param) ? param[0] : param;
const deletePatient = async (req, res, next) => {
    try {
        const id = getParamId(req.params.id);
        if (!id) {
            return res.status(400).json({ success: false, message: 'Invalid patient ID' });
        }
        await patient_service_1.PatientService.deletePatient(id);
        res.status(200).json({ success: true, message: 'Patient deleted successfully' });
    }
    catch (error) {
        next(error);
    }
};
exports.PatientController = {
    createPatient,
    getAllPatients,
    getSinglePatient,
    updatePatient,
    deletePatient,
};
