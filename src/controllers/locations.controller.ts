import { Request } from "@/middlewares/auth.middleware";
import { Response } from "express";
import prisma from "@/lib/prisma";

export async function getLocations(req: Request, res: Response) {
  try {
    const locations = await prisma.locations.findMany({
      include: {
        driver: {
          select: {
            id: true,
            name: true,
            last_name: true,
            status: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    const activeLocations = locations.filter(
      (loc) => loc.driver.status !== "OUT_OF_SERVICE"
    );

    return res.json(activeLocations);
  } catch (error) {
    console.error("❌ Error in getLocations:", error);
    return res.status(500).json({ error: "Error when obtaining locations" });
  }
}

export async function createLocation(req: Request, res: Response) {
  try {
    const { driver_id, lat, lng } = req.body;

    const location = await prisma.locations.upsert({
      where: { driver_id },
      update: { lat, long: lng },
      create: { driver_id, lat, long: lng },
    });

    return res.status(201).json({
      message: "LOCATION_CREATED",
      data: location,
    });
  } catch (error) {
    console.error("❌ Error when createLocation:", error);
    return res.status(500).json({ error: "Error when creating location" });
  }
}
