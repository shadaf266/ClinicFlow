
import mongoose from "mongoose";

import {
  createPaymentService,
  getAllPaymentsService,
  getPaymentHistoryService,
  updatePaymentStatusService,
} from "./payment.service.js";

// ==========================================
// CREATE PAYMENT
// POST /api/billing/payments
// ==========================================

export const createPayment = async (req, res) => {
  try {
    const payment = await createPaymentService(req.body);

    return res.status(201).json({
      success: true,
      message: "Payment created successfully",
      data: payment,
    });
  } catch (error) {
    console.error("Create Payment Error:", error.message);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET ALL PAYMENTS
// GET /api/billing/payments
// ==========================================

export const getAllPayments = async (req, res) => {
  try {
    const payments = await getAllPaymentsService();

    return res.status(200).json({
      success: true,
      message: "Payments fetched successfully",
      count: payments.length,
      data: payments,
    });
  } catch (error) {
    console.error("Get Payments Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch payments",
    });
  }
};

// ==========================================
// GET PATIENT PAYMENT HISTORY
// GET /api/billing/payments/history/:patientId
// ==========================================

export const getPaymentHistory = async (req, res) => {
  try {
    const { patientId } = req.params;

    if (!mongoose.isValidObjectId(patientId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Patient ID",
      });
    }

    const payments = await getPaymentHistoryService(patientId);

    return res.status(200).json({
      success: true,
      message: "Payment history fetched successfully",
      count: payments.length,
      data: payments,
    });
  } catch (error) {
    console.error("Payment History Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch payment history",
    });
  }
};

// ==========================================
// UPDATE PAYMENT STATUS
// PATCH /api/billing/payments/:paymentId/status
// ==========================================

export const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { paymentStatus } = req.body;

    // Validate Payment ID
    if (!mongoose.isValidObjectId(paymentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Payment ID",
      });
    }

    // Validate Payment Status
    const allowedStatuses = ["paid", "pending", "failed"];

    if (!allowedStatuses.includes(paymentStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment status",
      });
    }

    const payment = await updatePaymentStatusService(
      paymentId,
      paymentStatus
    );

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Payment status updated successfully",
      data: payment,
    });
  } catch (error) {
    console.error("Update Payment Status Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update payment status",
    });
  }
};
