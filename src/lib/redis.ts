import { redisConfig } from "@/config/redis";
import Redis from "ioredis";

let redis: Redis;

export async function getRedisClient(): Promise<Redis> {
  if (!redis) {
    redis = new Redis({
      ...redisConfig,
    });

    redis.on("connect", () => console.log("✅ Redis connected"));
    redis.on("error", (err) => console.error("❌ Redis error:", err));
  }

  return redis;
}
