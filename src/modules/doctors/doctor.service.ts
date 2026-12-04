import mongoose from 'mongoose';
import { ApiError } from '../../utils/apiError';
import { IPatient } from '../patients/patient.interface';
import { Patient } from '../patients/patient.model';
import { IDoctor, IDoctorQuery } from './doctor.interface';
import { Doctor } from './doctor.model';

function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const createDoctor = async (payload: Partial<IDoctor>) => {
  const existing = await Doctor.findOne({ email: payload.email?.toLowerCase() });
  if (existing) {
    throw new ApiError(409, 'Doctor with this email already exists');
  }
  return Doctor.create(payload);
};

const getAllDoctors = async (params: IDoctorQuery) => {
  const page = Math.max(Number(params.page) || 1, 1);
  const limit = Math.min(Math.max(Number(params.limit) || 10, 1), 100);
  const skip = (page - 1) * limit;

  const andConditions: Record<string, unknown>[] = [];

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
    const dateFilter: Record<string, Date> = {};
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

  const filter: Record<string, unknown> =
    andConditions.length > 0 ? { $and: andConditions } : {};

  const [doctors, total] = await Promise.all([
    Doctor.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Doctor.countDocuments(filter),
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

const updateDoctor = async (doctorId: string, payload: Partial<IDoctor>) => {
  if (!mongoose.Types.ObjectId.isValid(doctorId)) {
    throw new ApiError(400, 'Invalid doctor ID');
  }

  if (payload.email) {
    const duplicate = await Doctor.findOne({
      email: payload.email.toLowerCase(),
      _id: { $ne: doctorId },
    });
    if (duplicate) {
      throw new ApiError(409, 'Another doctor already uses this email');
    }
  }

  const updatedDoctor = await Doctor.findByIdAndUpdate(
    doctorId,
    { $set: payload },
    { new: true, runValidators: true }
  ).lean();

  if (!updatedDoctor) {
    throw new ApiError(404, 'Doctor not found');
  }

  return updatedDoctor;
};

const deleteDoctor = async (doctorId: string) => {
  if (!mongoose.Types.ObjectId.isValid(doctorId)) {
    throw new ApiError(400, 'Invalid doctor ID');
  }

  const deletedDoctor = await Doctor.findByIdAndDelete(doctorId).lean();
  if (!deletedDoctor) {
    throw new ApiError(404, 'Doctor not found');
  }

  await Patient.deleteMany({ doctorId });

  return deletedDoctor;
};

const getDoctorPatients = async (doctorId: string) => {
  if (!mongoose.Types.ObjectId.isValid(doctorId)) {
    throw new ApiError(400, 'Invalid doctor ID');
  }

  const doctor = await Doctor.findById(doctorId).lean();
  if (!doctor) {
    throw new ApiError(404, 'Doctor not found');
  }

  const patients = await Patient.find({ doctorId }).sort({ visitDate: -1 }).lean();
  return { doctor, patients };
};

const addPatientUnderDoctor = async (doctorId: string, payload: Partial<IPatient>) => {
  if (!mongoose.Types.ObjectId.isValid(doctorId)) {
    throw new ApiError(400, 'Invalid doctor ID');
  }

  const doctor = await Doctor.findById(doctorId);
  if (!doctor) {
    throw new ApiError(404, 'Doctor not found');
  }

  return Patient.create({
    ...payload,
    doctorId,
    visitDate: payload.visitDate ? new Date(payload.visitDate) : new Date(),
  });
};

const removePatientFromDoctor = async (doctorId: string, patientId: string) => {
  if (!mongoose.Types.ObjectId.isValid(doctorId) || !mongoose.Types.ObjectId.isValid(patientId)) {
    throw new ApiError(400, 'Invalid ID');
  }

  const deleted = await Patient.findOneAndDelete({ _id: patientId, doctorId });
  if (!deleted) {
    throw new ApiError(404, 'Patient not found under this doctor');
  }

  return deleted;
};

export const DoctorService = {
  createDoctor,
  getAllDoctors,
  updateDoctor,
  deleteDoctor,
  getDoctorPatients,
  addPatientUnderDoctor,
  removePatientFromDoctor,
};
