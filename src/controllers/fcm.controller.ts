import { Request } from "@/middlewares/auth.middleware";
import { Response } from "express";
import { getRedisClient } from "@/lib/redis";

export async function registerToken(req: Request, res: Response) {
  const { token } = req.body;
  const userId = req.user?.firebase_uid;

  if (!token) {
    return res.status(400).json({ message: "TOKEN_REQUIRED" });
  }

  if (!userId) {
    return res.status(401).json({ message: "UNAUTHORIZED" });
  }

  try {
    const redis = await getRedisClient();

    await redis.set(`fcm:${userId}`, token);

    return res.status(200).json({ message: "TOKEN_REGISTERED" });
  } catch (error) {
    console.error("❌ Error registering token:", error);
    return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
  }
}
