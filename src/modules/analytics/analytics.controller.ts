import { NextFunction, Request, Response } from 'express';
import { AnalyticsService } from './analytics.service';

const getDashboardStats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const days = Number(req.query.days) || 14;
    const stats = await AnalyticsService.getDashboardStats(days);
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

export const AnalyticsController = {
  getDashboardStats,
};
