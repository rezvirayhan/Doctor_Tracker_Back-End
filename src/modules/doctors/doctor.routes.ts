import { Router } from 'express';
import { protect } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { DoctorController } from './doctor.controller';
import { DoctorValidation } from './doctor.validation';

const router = Router();

router.use(protect);

router.get('/', DoctorController.getAllDoctors);
router.post('/', validate(DoctorValidation.createDoctorValidation), DoctorController.createDoctor);
router.get('/:id/patients', DoctorController.getDoctorPatients);
router.post(
  '/:id/patients',
  validate(DoctorValidation.addDoctorPatientValidation),
  DoctorController.addPatientUnderDoctor
);
router.delete('/:id/patients/:patientId', DoctorController.removePatientFromDoctor);
router.patch('/:id', DoctorController.updateDoctor);
router.delete('/:id', DoctorController.deleteDoctor);
export const DoctorRoutes = router;
