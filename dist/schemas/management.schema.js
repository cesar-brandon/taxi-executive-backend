"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateServiceStatusSchema = exports.updateServiceSchema = exports.createServiceSchema = void 0;
const zod_1 = require("zod");
exports.createServiceSchema = zod_1.z.object({
    client_id: zod_1.z.number(),
    driver_id: zod_1.z.number().nullable().optional(),
    origin_lat: zod_1.z.number().min(-90).max(90),
    origin_lng: zod_1.z.number().min(-180).max(180),
    origin_address: zod_1.z.string().max(255),
    destination_lat: zod_1.z.number().min(-90).max(90),
    destination_lng: zod_1.z.number().min(-180).max(180),
    destination_address: zod_1.z.string().max(255),
    payment_method: zod_1.z.enum(["CASH", "CREDIT"]),
    amount_type: zod_1.z.enum(["ESTIMATED", "CLOSED"]),
    amount_value: zod_1.z.number().min(0),
    date: zod_1.z.string().optional(),
    comment: zod_1.z.string().max(255).optional(),
    is_inmediate: zod_1.z.boolean().default(false),
    is_van: zod_1.z.boolean().default(false),
    is_airport: zod_1.z.boolean().default(false),
    flight_number: zod_1.z.string().max(50).optional().nullable(),
    num_passengers: zod_1.z.number().int().min(1).optional().nullable(),
    num_luggage: zod_1.z.number().int().min(0).optional().nullable(),
    luggage_type: zod_1.z
        .enum(["CABIN", "MEDIUM", "LARGE", "EXTRA_LARGE"])
        .optional()
        .nullable(),
});
exports.updateServiceSchema = exports.createServiceSchema.extend({
    client_id: zod_1.z.number().optional(),
    status: zod_1.z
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
exports.updateServiceStatusSchema = zod_1.z.object({
    status: zod_1.z.enum([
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
    observations: zod_1.z.string().max(255).optional(),
});
