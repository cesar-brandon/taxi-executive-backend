import { z } from "zod";

export const updateServiceSchema = z.object({
  status: z
    .enum([
      "CONFIRMED",
      "ON_ROUTE",
      "AT_DOOR",
      "WITH_CUSTOMER",
      "COMPLETED",
      "REJECTED",
      "CANCELLED",
    ])
    .optional(),
});
