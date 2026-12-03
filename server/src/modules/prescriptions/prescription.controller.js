import { sendSuccess } from "../../utils/ApiResponse.js";
import { createPrescription } from "./prescription.service.js";

export const create = async (req, res) => {
  // TODO (Day 4): use req.user._id only, remove the req.body.doctor fallback
  const doctorId = req.user?._id ?? req.body.doctor;

  const prescription = await createPrescription(req.body, doctorId);

  return sendSuccess(res, {
    statusCode: 201,
    message: "Prescription created successfully",
    data: prescription,
  });
};