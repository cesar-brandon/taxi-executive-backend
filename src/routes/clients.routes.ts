import { getAllClients } from "@/controllers/clients.controller";
import { Router } from "express";

const router = Router();

router.get("/", getAllClients);

export default router;
