import { Request } from "@/middlewares/auth.middleware";
import { Response } from "express";
import prisma from "@/lib/prisma";

export const getAllClients = async (req: Request, res: Response) => {
  try {
    const clients = await prisma.client.findMany();
    return res.status(200).json(clients);
  } catch (error) {
    return res.status(500).json({ message: "ERROR_FETCHING_CLIENTS" });
  }
};
