import {
  driverAvailable,
  getAllDrivers,
  getAvailableDriver,
  getCurrentDriver,
  getLatestService,
  updateDriverLocation,
} from "@/controllers/drivers.controller";
import authMiddleware from "@/middlewares/auth.middleware";
import { validateSchema } from "@/middlewares/validator.middleware";
import {
  driverAvailableSchema,
  driverLocationSchema,
} from "@/schemas/driver.schema";
import { Router } from "express";

const router = Router();

router.use(authMiddleware);

router.get("/", getAllDrivers);
router.patch(
  "/available",
  validateSchema(driverAvailableSchema),
  driverAvailable
);
router.get("/available", getAvailableDriver);
router.get("/current", getCurrentDriver);
router.post(
  "/location",
  validateSchema(driverLocationSchema),
  updateDriverLocation
);
router.get("/latest", getLatestService);

export default router;
