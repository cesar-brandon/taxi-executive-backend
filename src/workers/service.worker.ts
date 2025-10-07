import { Worker } from "bullmq";
import { redisConfig } from "@/config/redis";
import prisma from "@/lib/prisma";
import admin from "@/utils/firebase";
import { formatInTimeZone } from "date-fns-tz";

const serviceWorker = new Worker(
  "serviceQueue",
  async (job) => {
    switch (job.name) {
      case "unassignedDriver": {
        const service = await prisma.service.findUnique({
          where: { id: job.data.serviceId },
        });

        if (!service) return;
        if (service.driver_id) return;
        if (service.status !== "UNASSIGNED") return;

        const formattedDate = formatInTimeZone(
          new Date(service.date),
          "Europe/Madrid",
          "dd-MM-yyyy HH:mm"
        );

        await admin.messaging().send({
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
  },
  { connection: redisConfig }
);

serviceWorker.on("completed", (job) => {
  console.log(`✅ Job completed: ${job.id}`);
});

serviceWorker.on("failed", (job, err) => {
  console.error(`❌ Job failed: ${job?.id}`, err);
});

export default serviceWorker;
