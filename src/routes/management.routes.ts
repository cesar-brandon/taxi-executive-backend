import {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  updateServiceStatus,
} from "@/controllers/management.controller";
import authMiddleware from "@/middlewares/auth.middleware";
import { validateSchema } from "@/middlewares/validator.middleware";
import { createServiceSchema, updateServiceStatusSchema } from "@/schemas/management.schema";
import { Router } from "express";

const router = Router();

router.use(authMiddleware);

router.get("/", getAllServices);
router.get("/:id", getServiceById);
router.post("/", validateSchema(createServiceSchema), createService);
router.put("/:id", validateSchema(createServiceSchema), updateService);
router.patch("/:id/status", validateSchema(updateServiceStatusSchema), updateServiceStatus);
router.get("/fee", getAllServices);

export default router;
