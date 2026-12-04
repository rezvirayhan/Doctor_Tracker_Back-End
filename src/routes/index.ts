import { Router } from 'express';
import { AuthRoutes } from '../modules/auth/auth.routes';
import { DoctorRoutes } from '../modules/doctors/doctor.routes';
import { PatientRoutes } from '../modules/patients/patient.routes';

const router = Router();

router.use('/auth', AuthRoutes);
router.use('/doctors', DoctorRoutes);
router.use('/patients', PatientRoutes);

export const RootRoutes = router;
