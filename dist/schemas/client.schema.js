"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateClientSchema = exports.createClientSchema = void 0;
const zod_1 = require("zod");
exports.createClientSchema = zod_1.z.object({
    prefix: zod_1.z.string().min(1).max(5),
    phone: zod_1.z.string().min(10).max(20),
    email: zod_1.z.string().email().max(191),
    name: zod_1.z.string().min(2).max(100),
    last_name: zod_1.z.string().min(2).max(100),
    info: zod_1.z.string().max(1000).optional(),
    address: zod_1.z.object({
        lat: zod_1.z.number().min(-90).max(90),
        lng: zod_1.z.number().min(-180).max(180),
        address: zod_1.z.string().max(255),
    }),
    secondary_address: zod_1.z
        .object({
        lat: zod_1.z.number().min(-90).max(90),
        lng: zod_1.z.number().min(-180).max(180),
        address: zod_1.z.string().max(255),
    })
        .nullable()
        .optional(),
    additional_info: zod_1.z.string().max(1000).optional(),
    show_phone: zod_1.z.boolean().default(true),
});
exports.updateClientSchema = exports.createClientSchema.partial();
