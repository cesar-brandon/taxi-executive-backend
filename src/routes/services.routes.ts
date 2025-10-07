import {
  getAllServices,
  getServiceById,
  updateService,
} from "@/controllers/services.controller";
import authMiddleware from "@/middlewares/auth.middleware";
import { validateSchema } from "@/middlewares/validator.middleware";
import { updateServiceSchema } from "@/schemas/service.schema";
import { Router } from "express";

const router = Router();

router.use(authMiddleware);

router.get("/", getAllServices);
router.get("/:id", getServiceById);
router.patch("/:id", validateSchema(updateServiceSchema), updateService);

export default router;
