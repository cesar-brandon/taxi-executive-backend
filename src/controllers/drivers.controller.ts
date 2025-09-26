import { Request } from "@/middlewares/auth.middleware";
import { Response } from "express";
import prisma from "@/lib/prisma";

export const getAllDrivers = async (req: Request, res: Response) => {
  try {
    const drivers = await prisma.driver.findMany();
    return res.status(200).json(drivers);
  } catch (error) {
    return res.status(500).json({ message: "ERROR_FETCHING_DRIVERS" });
  }
};
