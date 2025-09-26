import { z } from "zod";

export const createServiceSchema = z.object({
  client_id: z.number(),
  driver_id: z.number().optional(),
  origin_lat: z.number().min(-90).max(90),
  origin_lng: z.number().min(-180).max(180),
  destination_lat: z.number().min(-90).max(90),
  destination_lng: z.number().min(-180).max(180),
  payment_method: z.enum(["CASH", "CREDIT"]),
  date: z.string().optional(),
  comment: z.string().max(255).optional(),
});
