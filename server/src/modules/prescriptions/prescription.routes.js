import { Router } from "express";
import { create } from "./prescription.controller.js";

const router = Router();

router.post("/", create);

export default router;