
import Payment from "../../models/Payment.js";

// Generate unique invoice number
const generateInvoiceNumber = () => {
  return `INV-${Date.now()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;
};

// CREATE PAYMENT SERVICE
export const createPaymentService = async (paymentData) => {
  const {
    patientId,
    appointmentId,
    consultationFee,
    medicineCharges = 0,
    paymentMethod,
    paymentStatus = "pending",
  } = paymentData;

  if (!patientId || !appointmentId) {
    throw new Error("Patient ID and Appointment ID are required");
  }

  if (
    consultationFee === undefined ||
    consultationFee === null ||
    consultationFee === ""
  ) {
    throw new Error("Consultation fee is required");
  }

  const consultation = Number(consultationFee);
  const medicine = Number(medicineCharges);

  if (
    !Number.isFinite(consultation) ||
    !Number.isFinite(medicine) ||
    consultation < 0 ||
    medicine < 0
  ) {
    throw new Error("Invalid payment amount");
  }

  const totalAmount = consultation + medicine;
  const invoiceNumber = generateInvoiceNumber();

  const payment = await Payment.create({
    patientId,
    appointmentId,
    invoiceNumber,
    consultationFee: consultation,
    medicineCharges: medicine,
    totalAmount,
    paymentMethod,
    paymentStatus,
  });

  return payment;
};

// GET ALL PAYMENTS SERVICE
export const getAllPaymentsService = async () => {
  const payments = await Payment.find().sort({
    createdAt: -1,
  });

  return payments;
};

// GET PAYMENT HISTORY BY PATIENT ID
export const getPaymentHistoryService = async (patientId) => {
  const paymentHistory = await Payment.find({
    patientId,
  }).sort({
    createdAt: -1,
  });

  return paymentHistory;
};

// UPDATE PAYMENT STATUS SERVICE
export const updatePaymentStatusService = async (
  paymentId,
  paymentStatus
) => {
  const payment = await Payment.findByIdAndUpdate(
    paymentId,
    {
      paymentStatus,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  return payment;
};
