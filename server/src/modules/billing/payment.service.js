
import Payment from "../../models/Payment.js";

// Generate unique invoice number
const generateInvoiceNumber = () => {
  return `INV-${Date.now()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;
};

// Create Payment Service
export const createPaymentService = async (paymentData) => {
  const {
    patientId,
    appointmentId,
    consultationFee,
    medicineCharges = 0,
    paymentMethod,
    paymentStatus = "pending",
  } = paymentData;

  // Required fields validation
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

  // Convert amounts into numbers
  const consultation = Number(consultationFee);
  const medicine = Number(medicineCharges);

  // Amount validation
  if (
    !Number.isFinite(consultation) ||
    !Number.isFinite(medicine) ||
    consultation < 0 ||
    medicine < 0
  ) {
    throw new Error("Invalid payment amount");
  }

  // Calculate total on backend
  const totalAmount = consultation + medicine;

  // Generate invoice number
  const invoiceNumber = generateInvoiceNumber();

  // Create payment document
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
