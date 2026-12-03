import { sendSuccess } from "../../utils/ApiResponse.js";
import { registerUser, loginUser } from "./auth.service.js";

export const register = async (req, res) => {
  const data = await registerUser(req.body);
  return sendSuccess(res, {
    statusCode: 201,
    message: "Registered successfully",
    data,
  });
};

export const login = async (req, res) => {
  const data = await loginUser(req.body);
  return sendSuccess(res, { message: "Login successful", data });
};