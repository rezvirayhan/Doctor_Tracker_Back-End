import mongoose from 'mongoose';
import { ApiError } from '../../utils/apiError';
import { Doctor } from '../doctors/doctor.model';
import { IPatient, IPatientQuery } from './patient.interface';
import { Patient } from './patient.model';

const createPatient = async (payload: Partial<IPatient>) => {
  const doctorExists = await Doctor.findById(payload.doctorId);
  if (!doctorExists) {
    throw new ApiError(404, 'Assigned doctor not found');
  }

  const patient = await Patient.create({
    ...payload,
    visitDate: payload.visitDate ? new Date(payload.visitDate) : new Date(),
  });

  return patient.populate('doctorId', 'name specialization hospital');
};

const getAllPatients = async (params: IPatientQuery) => {
  const page = Math.max(Number(params.page) || 1, 1);
  const limit = Math.min(Math.max(Number(params.limit) || 10, 1), 100);
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = {};

  if (params.condition) {
    filter.condition = params.condition;
  }

  if (params.doctorId && mongoose.Types.ObjectId.isValid(params.doctorId)) {
    filter.doctorId = new mongoose.Types.ObjectId(params.doctorId);
  }

  if (params.startDate || params.endDate) {
    filter.visitDate = {};
    if (params.startDate) {
      (filter.visitDate as Record<string, Date>).$gte = new Date(params.startDate);
    }
    if (params.endDate) {
      (filter.visitDate as Record<string, Date>).$lte = new Date(params.endDate);
    }
  }

  if (params.search && params.search.trim()) {
    const regex = new RegExp(params.search.trim(), 'i');
    filter.$or = [{ name: regex }, { phone: regex }, { condition: regex }];
  }

  const [patients, total] = await Promise.all([
    Patient.find(filter)
      .populate('doctorId', 'name specialization hospital')
      .sort({ visitDate: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Patient.countDocuments(filter),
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

const getSinglePatient = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid patient ID');
  }

  const patient = await Patient.findById(id)
    .populate('doctorId', 'name specialization hospital')
    .lean();

  if (!patient) {
    throw new ApiError(404, 'Patient not found');
  }

  return patient;
};

const updatePatient = async (id: string, payload: Partial<IPatient>) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid patient ID');
  }

  if (payload.doctorId) {
    const doctorExists = await Doctor.findById(payload.doctorId);
    if (!doctorExists) {
      throw new ApiError(404, 'Assigned doctor not found');
    }
  }

  const updated = await Patient.findByIdAndUpdate(
    id,
    {
      ...payload,
      ...(payload.visitDate ? { visitDate: new Date(payload.visitDate) } : {}),
    },
    { new: true, runValidators: true }
  ).populate('doctorId', 'name specialization hospital');

  if (!updated) {
    throw new ApiError(404, 'Patient not found');
  }

  return updated;
};

const deletePatient = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid patient ID');
  }

  const deleted = await Patient.findByIdAndDelete(id);
  if (!deleted) {
    throw new ApiError(404, 'Patient not found');
  }

  return deleted;
};

export const PatientService = {
  createPatient,
  getAllPatients,
  getSinglePatient,
  updatePatient,
  deletePatient,
};
