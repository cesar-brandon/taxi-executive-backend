import admin from "@/utils/firebase";
import { NextFunction, Request as ExpressRequest, Response } from "express";

export type Request = ExpressRequest & {
  user?: {
    uid: string;
    email?: string;
  };
};

export default async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      res.status(401).json({ message: "UNAUTHORIZED" });
      return;
    }

    const idToken = authHeader.split("Bearer ")[1];
    const decodedToken = await admin.auth().verifyIdToken(idToken);

    req.user = decodedToken;

    next();
  } catch (error) {
    console.error("Error in auth middleware:", error);
    res.status(401).json({ message: "UNAUTHORIZED" });
  }
}
