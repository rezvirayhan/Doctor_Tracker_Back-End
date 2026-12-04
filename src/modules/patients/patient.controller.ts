import { NextFunction, Request, Response } from 'express';
import { PatientService } from './patient.service';

const createPatient = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patient = await PatientService.createPatient(req.body);
    res.status(201).json({ success: true, data: patient });
  } catch (error) {
    next(error);
  }
};

const getAllPatients = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await PatientService.getAllPatients(req.query);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getSinglePatient = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patient = await PatientService.getSinglePatient(req.params.id);
    res.status(200).json({ success: true, data: patient });
  } catch (error) {
    next(error);
  }
};

const updatePatient = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patient = await PatientService.updatePatient(req.params.id, req.body);
    res.status(200).json({ success: true, data: patient });
  } catch (error) {
    next(error);
  }
};

const deletePatient = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await PatientService.deletePatient(req.params.id);
    res.status(200).json({ success: true, message: 'Patient deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const PatientController = {
  createPatient,
  getAllPatients,
  getSinglePatient,
  updatePatient,
  deletePatient,
};
