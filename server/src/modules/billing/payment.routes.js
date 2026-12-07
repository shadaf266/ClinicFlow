
import express from "express";

import {
  createPayment,
  getAllPayments,
  getPaymentHistory,
  updatePaymentStatus,
} from "./payment.controller.js";

const router = express.Router();

// Create Payment
router.post("/", createPayment);

// Get All Payments
router.get("/", getAllPayments);

// Get Patient Payment History
router.get("/history/:patientId", getPaymentHistory);

// Update Payment Status
router.patch("/:paymentId/status", updatePaymentStatus);

export default router;
