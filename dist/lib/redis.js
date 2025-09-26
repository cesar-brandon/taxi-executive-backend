"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRedisClient = getRedisClient;
const ioredis_1 = __importDefault(require("ioredis"));
let redis;
async function getRedisClient() {
    if (!redis) {
        redis = new ioredis_1.default();
        redis.on("connect", () => console.log("✅ Redis connected"));
        redis.on("error", (err) => console.error("❌ Redis error:", err));
    }
    return redis;
}
