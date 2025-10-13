import { z } from "zod";

export const createClientSchema = z.object({
  prefix: z.string().min(1).max(5),
  phone: z.string().min(10).max(20),
  email: z.string().email().max(191),
  name: z.string().min(2).max(100),
  last_name: z.string().min(2).max(100),
  info: z.string().max(1000).optional(),
  address: z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
    address: z.string().max(255),
  }),
  secondary_address: z
    .object({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
      address: z.string().max(255),
    })
    .nullable()
    .optional(),
  additional_info: z.string().max(1000).optional(),
  show_phone: z.boolean().default(true),
});

export const updateClientSchema = createClientSchema.partial();
