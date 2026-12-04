import mongoose from "mongoose";
import FollowUp from "../../models/FollowUp.js";
import Prescription from "../../models/Prescription.js";
import ApiError from "../../utils/ApiError.js";
import assertValidId from "../../utils/assertValidId.js";

export const createFollowUp = async (data, doctorId) => {
  const { patient, prescription, appointment, followUpDate, reason, notes } = data;

  assertValidId(patient, "patient");
  if (appointment) assertValidId(appointment, "appointment");

  if (!reason?.trim()) throw new ApiError(400, "Reason is required");
  if (!followUpDate) throw new ApiError(400, "Follow-up date is required");

  const date = new Date(followUpDate);
  if (Number.isNaN(date.getTime())) {
    throw new ApiError(400, "Follow-up date is invalid");
  }
  const todayUtc = new Date();
  todayUtc.setUTCHours(0, 0, 0, 0);
  if (date < todayUtc) {
    throw new ApiError(400, "Follow-up date cannot be in the past");
  }

  if (mongoose.models.Patient) {
    const patientExists = await mongoose.models.Patient.exists({ _id: patient });
    if (!patientExists) throw new ApiError(404, "Patient not found");
  }

  if (prescription) {
    assertValidId(prescription, "prescription");
    const rx = await Prescription.findById(prescription).select("patient");
    if (!rx) throw new ApiError(404, "Prescription not found");
    if (String(rx.patient) !== String(patient)) {
      throw new ApiError(400, "Prescription does not belong to this patient");
    }
  }

  return FollowUp.create({
    patient,
    doctor: doctorId,
    prescription,
    appointment,
    followUpDate: date,
    reason: reason.trim(),
    notes,
  });
};