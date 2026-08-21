import { Router} from "express";

import {
  register,
  login,
  refreshToken,
  logout,
  forgotPassword,
  resetPassword,
} from "../controllers/authController.js";

import { protect, superAdminOnly } from "../middleware/authMiddleware.js";

import {
  registerLimiter,
  loginLimiter,
  forgotPasswordLimiter,
  
} from "../middleware/rateMiddleware.js";

const authRouter = Router();


authRouter.post("/register", protect, superAdminOnly, registerLimiter, register);

authRouter.post("/login", loginLimiter, login);

authRouter.post("/refresh-token", refreshToken);

authRouter.post("/logout", protect, logout);

authRouter.post("/forgot-password", forgotPasswordLimiter, forgotPassword);

authRouter.post("/reset-password/:token",  resetPassword);

export default authRouter;
