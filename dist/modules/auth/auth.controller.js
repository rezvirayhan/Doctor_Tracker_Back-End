"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("./auth.service");
const registerAdmin = async (req, res, next) => {
    try {
        const result = await auth_service_1.AuthService.registerAdmin(req.body);
        res.status(201).json({ success: true, data: result });
    }
    catch (error) {
        next(error);
    }
};
const loginAdmin = async (req, res, next) => {
    try {
        const result = await auth_service_1.AuthService.loginAdmin(req.body);
        res.status(200).json({ success: true, data: result });
    }
    catch (error) {
        next(error);
    }
};
exports.AuthController = {
    registerAdmin,
    loginAdmin,
};
