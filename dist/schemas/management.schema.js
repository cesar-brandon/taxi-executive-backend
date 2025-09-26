"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createServiceSchema = void 0;
const zod_1 = require("zod");
exports.createServiceSchema = zod_1.z.object({
    client_id: zod_1.z.number(),
    driver_id: zod_1.z.number().optional(),
    origin_lat: zod_1.z.number().min(-90).max(90),
    origin_lng: zod_1.z.number().min(-180).max(180),
    destination_lat: zod_1.z.number().min(-90).max(90),
    destination_lng: zod_1.z.number().min(-180).max(180),
    payment_method: zod_1.z.enum(["CASH", "CREDIT"]),
    date: zod_1.z.string().optional(),
    comment: zod_1.z.string().max(255).optional(),
});
