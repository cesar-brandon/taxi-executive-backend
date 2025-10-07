import { redisConfig } from "@/config/redis";
import { Queue } from "bullmq";

export const serviceQueue = new Queue("serviceQueue", {
  connection: redisConfig,
});
