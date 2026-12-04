import { Router } from 'express';
import { AuthRoutes } from '../modules/auth/auth.routes';
import { DoctorRoutes } from '../modules/doctors/doctor.routes';

const router = Router();

router.use('/auth', AuthRoutes);
router.use('/doctors', DoctorRoutes);

export const RootRoutes = router;
