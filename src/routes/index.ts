import { Router } from 'express';
import { AnalyticsRoutes } from '../modules/analytics/analytics.routes';
import { AuthRoutes } from '../modules/auth/auth.routes';
import { DoctorRoutes } from '../modules/doctors/doctor.routes';
import { PatientRoutes } from '../modules/patients/patient.routes';

const router = Router();

router.use('/auth', AuthRoutes);
router.use('/doctors', DoctorRoutes);
router.use('/patients', PatientRoutes);
router.use('/analytics', AnalyticsRoutes);

export const RootRoutes = router;
