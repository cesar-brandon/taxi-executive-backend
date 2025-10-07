"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.driverLocationSchema = exports.driverAvailableSchema = void 0;
const zod_1 = require("zod");
exports.driverAvailableSchema = zod_1.z.object({
    status: zod_1.z.enum(["AVAILABLE", "BUSY", "OUT_OF_SERVICE"]),
});
exports.driverLocationSchema = zod_1.z.object({
    lat: zod_1.z.number().min(-90).max(90),
    lng: zod_1.z.number().min(-180).max(180),
});
