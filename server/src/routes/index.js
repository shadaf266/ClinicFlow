import { Router } from "express";
import mongoose from "mongoose";
import { sendSuccess } from "../utils/ApiResponse.js";
import authRoutes from "../modules/auth/auth.routes.js";
import prescriptionRoutes from "../modules/prescriptions/prescription.routes.js";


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
router.use("/prescriptions", prescriptionRoutes);

export default router;