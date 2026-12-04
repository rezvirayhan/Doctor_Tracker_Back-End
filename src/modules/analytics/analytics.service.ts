import { Doctor } from '../doctors/doctor.model';
import { Patient } from '../patients/patient.model';
import { IDashboardStats } from './analytics.interface';

const getDashboardStats = async (days = 14): Promise<IDashboardStats> => {
  const safeDays = Math.min(Math.max(Number(days) || 14, 1), 90);
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - safeDays);

  const [totalDoctors, totalPatients, patientsPerDoctor, dateStats] = await Promise.all([
    Doctor.countDocuments(),
    Patient.countDocuments(),
    Patient.aggregate([
      {
        $group: {
          _id: '$doctorId',
          patientCount: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'doctors',
          localField: '_id',
          foreignField: '_id',
          as: 'doctor',
        },
      },
      { $unwind: '$doctor' },
      {
        $project: {
          _id: 0,
          doctorId: { $toString: '$_id' },
          doctorName: '$doctor.name',
          specialization: '$doctor.specialization',
          patientCount: 1,
        },
      },
      { $sort: { patientCount: -1 } },
    ]),
    Patient.aggregate([
      { $match: { visitDate: { $gte: startDate } } },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$visitDate' },
          },
          patients: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          _id: 0,
          date: '$_id',
          patients: 1,
        },
      },
    ]),
  ]);

  return {
    summary: {
      totalDoctors,
      totalPatients,
    },
    patientsPerDoctor,
    dateStats,
  };
};

export const AnalyticsService = {
  getDashboardStats,
};
