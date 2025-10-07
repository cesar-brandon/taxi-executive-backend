"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateServiceSchema = void 0;
const zod_1 = require("zod");
exports.updateServiceSchema = zod_1.z.object({
    status: zod_1.z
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
