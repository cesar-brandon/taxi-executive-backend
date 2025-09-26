import { registerToken } from "@/controllers/fcm.controller";
import authMiddleware from "@/middlewares/auth.middleware";
import { Router } from "express";

const router = Router();

router.use(authMiddleware);

router.post("/register", registerToken);

export default router;
