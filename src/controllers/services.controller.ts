import { Request } from "@/middlewares/auth.middleware";
import { Response } from "express";
import prisma from "@/lib/prisma";
import { getRedisClient } from "@/lib/redis";

export async function getServiceById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const serviceId = parseInt(id, 10);

    if (isNaN(serviceId)) {
      return res.status(400).json({ message: "INVALID_SERVICE_ID" });
    }

    const service = await prisma.service.findUnique({
      where: { id: serviceId, driver_id: req.user?.id },
      include: {
        driver: true,
        client: true,
      },
    });

    if (!service) {
      return res.status(404).json({ message: "SERVICE_NOT_FOUND" });
    }

    return res.status(200).json(service);
  } catch (error) {
    return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
  }
}

export async function getAllServices(req: Request, res: Response) {
  try {
    const user = req.user;

    const services = await prisma.service.findMany({
      orderBy: { date: "desc" },
      include: { driver: true, client: true },
      where: user ? { driver_id: req.user?.id } : {},
    });

    const total = services.length;

    const grouped = services.reduce<Record<string, typeof services>>(
      (acc, service) => {
        const dateKey = service.date.toISOString().split("T")[0]; // YYYY-MM-DD
        if (!acc[dateKey]) {
          acc[dateKey] = [];
        }
        acc[dateKey].push(service);
        return acc;
      },
      {}
    );

    return res.status(200).json({
      total,
      ...grouped,
    });
  } catch (error) {
    return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
  }
}

export const updateService = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const serviceId = parseInt(id, 10);

    if (isNaN(serviceId)) {
      return res.status(400).json({ message: "INVALID_SERVICE_ID" });
    }

    const existingService = await prisma.service.findUnique({
      where: { id: serviceId, driver_id: req.user?.id },
    });

    if (!existingService) {
      return res.status(404).json({ message: "SERVICE_NOT_FOUND" });
    }

    const updatedService = await prisma.service.update({
      where: { id: serviceId },
      data: req.body,
    });

    return res.status(200).json(updatedService);
  } catch (error) {
    return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
  }
};
