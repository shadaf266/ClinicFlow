
import express from "express";

import {
  createPayment,
  getAllPayments,
  getPaymentHistory,
} from "./payment.controller.js";

const router = express.Router();

// Create Payment
router.post("/", createPayment);
router.get("/", getAllPayments);
router.get("/history/:patientId", getPaymentHistory);

export default router;
