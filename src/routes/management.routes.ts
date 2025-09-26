import {
  createService,
  getAllServices,
  getServiceById,
} from "@/controllers/management.controller";
import { validateSchema } from "@/middlewares/validator.middleware";
import { createServiceSchema } from "@/schemas/management.schema";
import { Router } from "express";

const router = Router();

router.get("/", getAllServices);
router.get("/:id", getServiceById);
router.post("/", validateSchema(createServiceSchema), createService);

export default router;
