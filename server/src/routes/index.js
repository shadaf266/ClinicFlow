
import { Router } from "express";
import mongoose from "mongoose";
import paymentRoutes from "../modules/billing/payment.routes.js";

const router = Router();

router.get("/health", (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(200).json({
    success: true,
    message: "ClinicFlow API health check",
    data: {
      status: "running",
      database: databaseConnected ? "connected" : "disconnected",
      timestamp: new Date().toISOString(),
    },
  });
});


router.use("/billing/payments", paymentRoutes);

export default router;
