
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    // Patient reference
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },

    // Appointment reference
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      required: true,
    },

    // Unique invoice number
    invoiceNumber: {
      type: String,
      required: true,
      unique: true,
    },

    // Billing amounts
    consultationFee: {
      type: Number,
      required: true,
      min: 0,
    },

    medicineCharges: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    // Payment method
    paymentMethod: {
      type: String,
      enum: ["cash", "upi", "card", "online"],
      required: true,
    },

    // Payment status
    paymentStatus: {
      type: String,
      enum: ["paid", "pending", "failed"],
      default: "pending",
    },

    paymentDate: {
      type: Date,
      default: Date.now,
    },

    // Future payment gateway integration
    paymentProvider: {
      type: String,
      default: null,
    },

    transactionId: {
      type: String,
      default: null,
    },

    gatewayOrderId: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
