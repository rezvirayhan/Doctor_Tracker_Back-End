"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsController = void 0;
const analytics_service_1 = require("./analytics.service");
const getDashboardStats = async (req, res, next) => {
    try {
        const days = Number(req.query.days) || 14;
        const stats = await analytics_service_1.AnalyticsService.getDashboardStats(days);
        res.status(200).json({ success: true, data: stats });
    }
    catch (error) {
        next(error);
    }
};
exports.AnalyticsController = {
    getDashboardStats,
};
