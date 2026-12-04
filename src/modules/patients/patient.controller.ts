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
    const idParam = req.params.id;
    const id = Array.isArray(idParam) ? idParam[0] : idParam;

    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid patient ID' });
    }

    const patient = await PatientService.getSinglePatient(id);
    res.status(200).json({ success: true, data: patient });
  } catch (error) {
    next(error);
  }
};

const updatePatient = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const idParam = req.params.id;
    const id = Array.isArray(idParam) ? idParam[0] : idParam;

    if (!id || typeof id !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid patient ID' });
    }

    const patient = await PatientService.updatePatient(id, req.body);
    res.status(200).json({ success: true, data: patient });
  } catch (error) {
    next(error);
  }
};

const getParamId = (param: string | string[] | undefined): string | undefined =>
  Array.isArray(param) ? param[0] : param;

const deletePatient = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = getParamId(req.params.id);

    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid patient ID' });
    }
    await PatientService.deletePatient(id);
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
