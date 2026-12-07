import mongoose from "mongoose";
import { getFollowUpSummary } from "../followups/followup.service.js";

// Ankit's Appointment model: adjust these to match his schema
const APPOINTMENT_DATE_FIELD = "appointmentDate";
const PENDING_STATUSES = ["pending", "scheduled"];

// Returns null (shown as "—") when that teammate's model is not registered yet
const countIfAvailable = (modelName, filter = {}) => {
  const Model = mongoose.models[modelName];
  return Model ? Model.countDocuments(filter) : null;
};

export const getDashboardStats = async (user) => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);

  const [patients, todayAppointments, pendingAppointments, followUps] =
    await Promise.all([
      countIfAvailable("Patient"),
      countIfAvailable("Appointment", {
        [APPOINTMENT_DATE_FIELD]: { $gte: start, $lt: end },
        status: { $ne: "cancelled" },
      }),
      countIfAvailable("Appointment", { status: { $in: PENDING_STATUSES } }),
      getFollowUpSummary(user),
    ]);

  return {
    patients,
    todayAppointments,
    pendingAppointments,
    pendingFollowUps: followUps.pending,
    overdueFollowUps: followUps.overdue,
  };
};
