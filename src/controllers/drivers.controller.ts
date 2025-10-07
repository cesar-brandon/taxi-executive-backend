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

export const driverAvailable = async (req: Request, res: Response) => {
  const { status } = req.body;
  const userId = req.user?.id;

  if (userId === undefined) {
    return res.status(401).json({ message: "UNAUTHORIZED" });
  }

  try {
    await prisma.driver.update({
      where: { id: userId },
      data: { status },
    });
    return res.status(200).json({ message: "STATUS_UPDATED" });
  } catch (error) {
    return res.status(500).json({ message: "ERROR_UPDATING_STATUS" });
  }
};

export const getAvailableDriver = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    const driver = await prisma.driver.findUnique({
      where: { status: "AVAILABLE", id: user?.id },
    });
    return res.status(200).json({
      status: driver?.status || "OUT_OF_SERVICE",
    });
  } catch (error) {
    return res.status(500).json({ message: "ERROR_FETCHING_DRIVERS" });
  }
};

export const getCurrentDriver = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    const driver = await prisma.driver.findUnique({
      where: { id: user?.id },
    });

    if (!driver) {
      return res.status(404).json({ message: "DRIVER_NOT_FOUND" });
    }

    return res.status(200).json(driver);
  } catch (error) {
    return res.status(500).json({ message: "ERROR_FETCHING_DRIVER" });
  }
};

export const updateDriverLocation = async (req: Request, res: Response) => {
  const { lat, lng } = req.body;
  const userId = req.user?.id;

  if (userId === undefined) {
    return res.status(401).json({ message: "UNAUTHORIZED" });
  }

  try {
    const driver = await prisma.driver.findUnique({
      where: { id: userId },
    });

    if (!driver) {
      return res.status(404).json({ message: "DRIVER_NOT_FOUND" });
    }
  } catch (error) {
    return res.status(500).json({ message: "ERROR_UPDATING_LOCATION" });
  }

  try {
    await prisma.locations.create({
      data: {
        driver_id: userId,
        lat,
        long: lng,
      },
    });
    return res.status(200).json({ message: "LOCATION_UPDATED" });
  } catch (error) {
    return res.status(500).json({ message: "ERROR_UPDATING_LOCATION" });
  }
};

export async function getLatestService(req: Request, res: Response) {
  // Obtiene el próximo servicio no CANCELED ni COMPLETED asignado al conductor, el más cercano en el tiempo a la fecha actual
  try {
    const userId = req.user?.id;

    if (userId === undefined) {
      return res.status(401).json({ message: "UNAUTHORIZED" });
    }

    const service = await prisma.service.findFirst({
      where: {
        driver_id: userId,
        status: {
          notIn: ["CANCELED", "COMPLETED", "REJECTED"],
        },
        date: {
          gte: new Date().toISOString(), // Mayor o igual a la fecha actual
        },
      },
      orderBy: {
        date: "asc",
      },
      include: {
        client: {
          select: {
            id: true,
            name: true,
            phone: true,
          },
        },
      },
    });

    console.log(service);

    if (!service) {
      return res.status(404).json({ message: "NO_UPCOMING_SERVICE" });
    }

    return res.status(200).json(service);
  } catch (error) {
    return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
  }
}
