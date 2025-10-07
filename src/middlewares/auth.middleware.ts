import admin from "@/utils/firebase";
import { NextFunction, Request as ExpressRequest, Response } from "express";
import prisma from "@/lib/prisma";
import { Driver } from "@prisma/client";

export type Request = ExpressRequest & {
  user?: Driver;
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

    const user = await prisma.driver.findUnique({
      where: { firebase_uid: decodedToken.uid },
    });

    if (!user) {
      res.status(401).json({ message: "UNAUTHORIZED" });
      return;
    }

    req.user = user;

    next();
  } catch (error) {
    console.error("Error in auth middleware:", error);
    res.status(401).json({ message: "UNAUTHORIZED" });
  }
}
