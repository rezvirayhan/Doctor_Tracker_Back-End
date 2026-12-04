"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../../config/env");
const apiError_1 = require("../../utils/apiError");
const auth_model_1 = require("./auth.model");
const registerAdmin = async (payload) => {
    const existing = await auth_model_1.Admin.findOne({ email: payload.email?.toLowerCase() });
    if (existing) {
        throw new apiError_1.ApiError(409, 'Admin already exists');
    }
    const hashedPassword = await bcryptjs_1.default.hash(payload.password, 10);
    const admin = await auth_model_1.Admin.create({
        ...payload,
        password: hashedPassword,
    });
    return {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
    };
};
const loginAdmin = async (payload) => {
    const admin = await auth_model_1.Admin.findOne({ email: payload.email.toLowerCase() }).select('+password');
    if (!admin) {
        throw new apiError_1.ApiError(401, 'Invalid email or password');
    }
    const isMatched = await bcryptjs_1.default.compare(payload.password, admin.password);
    if (!isMatched) {
        throw new apiError_1.ApiError(401, 'Invalid email or password');
    }
    const token = jsonwebtoken_1.default.sign({ id: admin._id, email: admin.email, role: admin.role }, env_1.env.jwtSecret, {
        expiresIn: env_1.env.jwtExpiresIn,
    });
    return {
        token,
        user: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
        },
    };
};
exports.AuthService = {
    registerAdmin,
    loginAdmin,
};
