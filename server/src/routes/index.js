import { Router } from "express";
import mongoose from "mongoose";
import { sendSuccess } from "../utils/ApiResponse.js";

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

export default router;
