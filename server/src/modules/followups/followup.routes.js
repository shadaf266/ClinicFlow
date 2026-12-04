import { Router } from "express";
import { create } from "./followup.controller.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";

const router = Router();

router.use(authorizeRoles("admin", "doctor"));

router.post("/", create);

export default router;