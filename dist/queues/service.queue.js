"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serviceQueue = void 0;
const redis_1 = require("@/config/redis");
const bullmq_1 = require("bullmq");
exports.serviceQueue = new bullmq_1.Queue("serviceQueue", {
    connection: redis_1.redisConfig,
});
