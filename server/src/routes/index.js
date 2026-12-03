import { Router } from "express";
import mongoose from "mongoose";
import { sendSuccess } from "../utils/ApiResponse.js";
import authRoutes from "../modules/auth/auth.routes.js";

const router = Router();

router.get("/health", (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  return sendSuccess(res, {
    message: "ClinicFlow API health check",
    data: {
      status: "running",
      database: databaseConnected ? "connected" : "disconnected",
      timestamp: new Date().toISOString(),
    },
  });
});

router.use("/auth", authRoutes);

export default router;