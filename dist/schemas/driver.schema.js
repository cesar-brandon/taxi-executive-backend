"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.driverAvailableSchema = void 0;
const zod_1 = require("zod");
exports.driverAvailableSchema = zod_1.z.object({
    status: zod_1.z.enum(["AVAILABLE", "BUSY", "OUT_OF_SERVICE"]),
});
