export interface IPatientPerDoctorStat {
  doctorId: string;
  doctorName: string;
  specialization: string;
  patientCount: number;
}

export interface IDateStat {
  date: string;
  patients: number;
}

export interface IDashboardStats {
  summary: {
    totalDoctors: number;
    totalPatients: number;
  };
  patientsPerDoctor: IPatientPerDoctorStat[];
  dateStats: IDateStat[];
}
