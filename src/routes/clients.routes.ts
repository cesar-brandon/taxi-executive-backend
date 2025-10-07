import {
  createClient,
  getAllClients,
  getClientById,
  updateClient,
} from "@/controllers/clients.controller";
import authMiddleware from "@/middlewares/auth.middleware";
import { validateSchema } from "@/middlewares/validator.middleware";
import {
  createClientSchema,
  updateClientSchema,
} from "@/schemas/client.schema";
import { Router } from "express";

const router = Router();

router.use(authMiddleware);

router.get("/", getAllClients);
router.get("/:id", getClientById);
router.post("/", validateSchema(createClientSchema), createClient);
router.patch("/:id", validateSchema(updateClientSchema), updateClient);

export default router;
