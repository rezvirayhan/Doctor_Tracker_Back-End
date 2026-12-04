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

const updateDoctor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const doctor = await DoctorService.updateDoctor(req.params.id, req.body);
    res.status(200).json({ success: true, data: doctor, message: 'Doctor updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deleteDoctor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await DoctorService.deleteDoctor(req.params.id);
    res.status(200).json({ success: true, message: 'Doctor deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const getDoctorPatients = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await DoctorService.getDoctorPatients(req.params.id);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

const addPatientUnderDoctor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patient = await DoctorService.addPatientUnderDoctor(req.params.id, req.body);
    res.status(201).json({ success: true, data: patient });
  } catch (error) {
    next(error);
  }
};

const removePatientFromDoctor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await DoctorService.removePatientFromDoctor(req.params.id, req.params.patientId);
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
