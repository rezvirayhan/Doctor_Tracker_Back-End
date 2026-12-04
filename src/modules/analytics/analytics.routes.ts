import { Router } from 'express';
import { protect } from '../../middlewares/auth.middleware';
import { AnalyticsController } from './analytics.controller';

const router = Router();

router.use(protect);
router.get('/dashboard', AnalyticsController.getDashboardStats);

export const AnalyticsRoutes = router;
