import { z } from "zod";

export const driverAvailableSchema = z.object({
  status: z.enum(["AVAILABLE", "BUSY", "OUT_OF_SERVICE"]),
});

export const driverLocationSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});