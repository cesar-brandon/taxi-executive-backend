import { getAllDrivers } from "@/controllers/drivers.controller";
import { Router } from "express";

const router = Router();

router.get("/", getAllDrivers);

export default router;
