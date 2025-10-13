import { z } from "zod";

export const createServiceSchema = z.object({
  client_id: z.number(),
  driver_id: z.number().nullable().optional(),

  origin_lat: z.number().min(-90).max(90),
  origin_lng: z.number().min(-180).max(180),
  origin_address: z.string().max(255),

  destination_lat: z.number().min(-90).max(90),
  destination_lng: z.number().min(-180).max(180),
  destination_address: z.string().max(255),

  payment_method: z.enum(["CASH", "CREDIT"]),
  amount_type: z.enum(["ESTIMATED", "CLOSED"]),
  amount_value: z.number().min(0),

  date: z.string().optional(),
  comment: z.string().max(255).optional(),

  is_inmediate: z.boolean().default(false),
  is_van: z.boolean().default(false),
  is_airport: z.boolean().default(false),

  flight_number: z.string().max(50).optional().nullable(),
  num_passengers: z.number().int().min(1).optional().nullable(),
  num_luggage: z.number().int().min(0).optional().nullable(),
  luggage_type: z
    .enum(["CABIN", "MEDIUM", "LARGE", "EXTRA_LARGE"])
    .optional()
    .nullable(),
});

export const updateServiceSchema = createServiceSchema.extend({
  client_id: z.number().optional(),
  status: z
    .enum([
      "UNASSIGNED",
      "ASSIGNED",
      "CONFIRMED",
      "ON_ROUTE",
      "COMPLETED",
      "CANCELED",
    ])
    .optional(),
});

export const updateServiceStatusSchema = z.object({
  status: z.enum([
    "UNASSIGNED",
    "ASSIGNED",
    "CONFIRMED",
    "ON_ROUTE",
    "AT_DOOR",
    "WITH_CUSTOMER",
    "COMPLETED",
    "CANCELED",
    "REJECTED",
  ]),
  observations: z.string().max(255).optional(),
});
