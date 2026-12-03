import mongoose from "mongoose";
import Prescription from "../../models/Prescription.js";
import ApiError from "../../utils/ApiError.js";

const assertValidId = (id, label) => {
  if (!id || !mongoose.isValidObjectId(id)) {
    throw new ApiError(400, `Valid ${label} id is required`);
  }
};

export const createPrescription = async (data, doctorId) => {
  const { patient, appointment, diagnosis, medicines, advice, notes } = data;

  assertValidId(patient, "patient");
  assertValidId(doctorId, "doctor");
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

  // Only checks the patient exists once Aayushi's Patient model is registered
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