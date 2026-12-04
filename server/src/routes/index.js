import { Router } from "express";
import mongoose from "mongoose";
import { sendSuccess } from "../utils/ApiResponse.js";
import { protect } from "../middleware/auth.middleware.js";
import authRoutes from "../modules/auth/auth.routes.js";
import prescriptionRoutes from "../modules/prescriptions/prescription.routes.js";
import followupRoutes from "../modules/followups/followup.routes.js";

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

router.use("/auth", authRoutes); // public
router.use("/prescriptions", protect, prescriptionRoutes); // protected
router.use("/followups", protect, followupRoutes); // protected

export default router;