import { Router } from 'express';
import { protect } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { PatientController } from './patient.controller';
import { PatientValidation } from './patient.validation';

const router = Router();

router.use(protect);

router.get('/', PatientController.getAllPatients);
router.get('/:id', PatientController.getSinglePatient);
router.post(
  '/',
  validate(PatientValidation.createPatientValidation),
  PatientController.createPatient
);
router.patch(
  '/:id',
  validate(PatientValidation.updatePatientValidation),
  PatientController.updatePatient
);
router.delete('/:id', PatientController.deletePatient);

export const PatientRoutes = router;
