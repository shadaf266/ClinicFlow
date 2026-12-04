import mongoose from "mongoose";
import Prescription from "../../models/Prescription.js";
import "../../models/User.js"; // registers User so populate("doctor") works
import ApiError from "../../utils/ApiError.js";
import assertValidId from "../../utils/assertValidId.js";

// Adjust to match the field names in Aayushi's Patient model
const PATIENT_FIELDS = "name fullName phone";

const withRefs = (query) => {
  query.populate("doctor", "name role");
  if (mongoose.models.Patient) query.populate("patient", PATIENT_FIELDS);
  return query;
};

export const createPrescription = async (data, doctorId) => {
  const { patient, appointment, diagnosis, medicines, advice, notes } = data;

  assertValidId(patient, "patient");
  if (appointment) assertValidId(appointment, "appointment");

  if (!diagnosis?.trim()) {
    throw new ApiError(400, "Diagnosis is required");
  }
  if (!Array.isArray(medicines) || medicines.length === 0) {
    throw new ApiError(400, "At least one medicine is required");
  }

  const cleanMedicines = medicines.map((m, i) => {
    if (!m.name?.trim() || !m.dosage?.trim() || !m.frequency?.trim()) {
      throw new ApiError(400, `Medicine ${i + 1}: name, dosage and frequency are required`);
    }
    return {
      name: m.name.trim(),
      dosage: m.dosage.trim(),
      frequency: m.frequency.trim(),
      duration: m.duration?.trim(),
      instructions: m.instructions?.trim(),
    };
  });

  if (mongoose.models.Patient) {
    const patientExists = await mongoose.models.Patient.exists({ _id: patient });
    if (!patientExists) throw new ApiError(404, "Patient not found");
  }

  return Prescription.create({
    patient,
    doctor: doctorId,
    appointment,
    diagnosis: diagnosis.trim(),
    medicines: cleanMedicines,
    advice,
    notes,
  });
};

// Doctors see only their own prescriptions; admins see all
export const getPrescriptions = async ({ patient, page, limit }, user) => {
  const filter = {};
  if (patient) {
    assertValidId(patient, "patient");
    filter.patient = patient;
  }
  if (user.role === "doctor") filter.doctor = user._id;

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

  const [prescriptions, total] = await Promise.all([
    withRefs(
      Prescription.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
    ),
    Prescription.countDocuments(filter),
  ]);

  return {
    prescriptions,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      pages: Math.ceil(total / limitNum),
    },
  };
};

// Full history of one patient, from every doctor (continuity of care)
export const getPatientHistory = async (patientId) => {
  assertValidId(patientId, "patient");
  return withRefs(Prescription.find({ patient: patientId }).sort({ createdAt: -1 }));
};