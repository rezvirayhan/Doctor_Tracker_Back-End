import { NextFunction, Request, Response } from 'express';
import { DoctorService } from './doctor.service';

const createDoctor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const doctor = await DoctorService.createDoctor(req.body);
    res.status(201).json({ success: true, data: doctor });
  } catch (error) {
    next(error);
  }
};

const getAllDoctors = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await DoctorService.getAllDoctors(req.query);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getParamId = (param: string | string[] | undefined): string | undefined =>
  Array.isArray(param) ? param[0] : param;

const updateDoctor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = getParamId(req.params.id);

    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid doctor ID' });
    }

    const doctor = await DoctorService.updateDoctor(id, req.body);
    res.status(200).json({ success: true, data: doctor, message: 'Doctor updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deleteDoctor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = getParamId(req.params.id);

    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid doctor ID' });
    }

    await DoctorService.deleteDoctor(id);
    res.status(200).json({ success: true, message: 'Doctor deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const getDoctorPatients = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = getParamId(req.params.id);

    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid doctor ID' });
    }

    const result = await DoctorService.getDoctorPatients(id);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

const addPatientUnderDoctor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = getParamId(req.params.id);

    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid doctor ID' });
    }

    const patient = await DoctorService.addPatientUnderDoctor(id, req.body);
    res.status(201).json({ success: true, data: patient });
  } catch (error) {
    next(error);
  }
};
const removePatientFromDoctor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = getParamId(req.params.id);
    const patientId = getParamId(req.params.patientId);

    if (!id || !patientId) {
      return res.status(400).json({ success: false, message: 'Invalid doctor ID or patient ID' });
    }

    await DoctorService.removePatientFromDoctor(id, patientId);
    res.status(200).json({ success: true, message: 'Patient removed from doctor list' });
  } catch (error) {
    next(error);
  }
};

export const DoctorController = {
  createDoctor,
  getAllDoctors,
  updateDoctor,
  deleteDoctor,
  getDoctorPatients,
  addPatientUnderDoctor,
  removePatientFromDoctor,
};
