"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bullmq_1 = require("bullmq");
const redis_1 = require("@/config/redis");
const prisma_1 = __importDefault(require("@/lib/prisma"));
const firebase_1 = __importDefault(require("@/utils/firebase"));
const date_fns_tz_1 = require("date-fns-tz");
const serviceWorker = new bullmq_1.Worker("serviceQueue", async (job) => {
    switch (job.name) {
        case "unassignedDriver": {
            const service = await prisma_1.default.service.findUnique({
                where: { id: job.data.serviceId },
            });
            if (!service)
                return;
            if (service.driver_id)
                return;
            if (service.status !== "UNASSIGNED")
                return;
            const formattedDate = (0, date_fns_tz_1.formatInTimeZone)(new Date(service.date), "Europe/Madrid", "dd-MM-yyyy HH:mm");
            await firebase_1.default.messaging().send({
                topic: "urgentServices",
                notification: {
                    title: "🚨 Servicio próximo sin conductor",
                    body: `Hay un servicio próximo que empieza a las ${formattedDate} y no tiene conductor asignado`,
                },
                data: {
                    serviceId: service.id.toString(),
                    type: "UNASSIGNED_ALERT",
                },
                android: {
                    priority: "high",
                    notification: { channelId: "urgent-services" },
                },
            });
            console.log(`📢 Notificación enviada para servicio ${service.id}`);
            break;
        }
        default:
            console.log("Unknown job type:", job.name);
            break;
    }
}, { connection: redis_1.redisConfig });
serviceWorker.on("completed", (job) => {
    console.log(`✅ Job completed: ${job.id}`);
});
serviceWorker.on("failed", (job, err) => {
    console.error(`❌ Job failed: ${job?.id}`, err);
});
exports.default = serviceWorker;
