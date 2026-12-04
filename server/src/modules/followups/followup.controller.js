import { sendSuccess } from "../../utils/ApiResponse.js";
import { createFollowUp } from "./followup.service.js";

export const create = async (req, res) => {
  const followUp = await createFollowUp(req.body, req.user._id);
  return sendSuccess(res, {
    statusCode: 201,
    message: "Follow-up created successfully",
    data: followUp,
  });
};