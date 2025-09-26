"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createService = createService;
exports.getServiceById = getServiceById;
exports.getAllServices = getAllServices;
const prisma_1 = __importDefault(require("@/lib/prisma"));
const redis_1 = require("@/lib/redis");
const firebase_1 = __importDefault(require("@/utils/firebase"));
async function createService(req, res) {
    try {
        const { client_id, driver_id, origin_lat, origin_lng, destination_lat, destination_lng, payment_method, date, comment, } = req.body;
        const client = await prisma_1.default.client.findUnique({
            where: { id: client_id },
        });
        if (!client) {
            return res.status(400).json({ message: "INVALID_CLIENT_ID" });
        }
        let driver = null;
        if (driver_id) {
            driver = await prisma_1.default.driver.findUnique({
                where: { id: driver_id },
            });
            if (!driver) {
                return res.status(400).json({ message: "INVALID_DRIVER_ID" });
            }
        }
        const responseOriginAddress = await fetch(`https://api.opencagedata.com/geocode/v1/json?q=${origin_lat}+${origin_lng}&key=${process.env.OPENCAGEDATA_API_KEY}`);
        const originData = await responseOriginAddress.json();
        const originAddress = originData.results[0]?.formatted || "Unknown address";
        const responseDestinationAddress = await fetch(`https://api.opencagedata.com/geocode/v1/json?q=${destination_lat}+${destination_lng}&key=${process.env.OPENCAGEDATA_API_KEY}`);
        const destinationData = await responseDestinationAddress.json();
        const destinationAddress = destinationData.results[0]?.formatted || "Unknown address";
        const origin = {
            address: originAddress,
            lat: origin_lat,
            lng: origin_lng,
        };
        const destination = {
            address: destinationAddress,
            lat: destination_lat,
            lng: destination_lng,
        };
        const dateDb = date ? new Date(date) : new Date();
        const newService = await prisma_1.default.service.create({
            data: {
                client_id,
                driver_id: driver_id || null,
                origin,
                destination,
                payment_method,
                date: dateDb,
                comments: comment,
                status: driver_id ? "ASSIGNED" : "UNASSIGNED",
            },
        });
        if (driver_id && driver) {
            try {
                const redis = await (0, redis_1.getRedisClient)();
                const token = await redis.get(`fcm:${driver.firebase_uid}`);
                if (token) {
                    await firebase_1.default.messaging().send({
                        token,
                        notification: {
                            title: "Nuevo servicio asignado",
                            body: `Tienes un nuevo viaje asignado por ${client.name} para el ${dateDb.toLocaleString()}`,
                        },
                        data: {
                            serviceId: newService.id.toString(),
                        },
                    });
                }
                else {
                    console.warn(`A driver with no FCM token: ${driver.id}`);
                }
            }
            catch (notifyError) {
                console.error("❌ Error when notifying driver:", notifyError);
            }
        }
        res.status(201).json({ message: "SERVICE_CREATED", id: newService.id });
    }
    catch (error) {
        console.error("❌ Error creating service:", error);
        res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
    }
}
async function getServiceById(req, res) {
    try {
        const { id } = req.params;
        const serviceId = parseInt(id, 10);
        if (isNaN(serviceId)) {
            return res.status(400).json({ message: "INVALID_SERVICE_ID" });
        }
        const service = await prisma_1.default.service.findUnique({
            where: { id: serviceId },
            include: {
                driver: true,
                client: true,
            },
        });
        if (!service) {
            return res.status(404).json({ message: "SERVICE_NOT_FOUND" });
        }
        return res.status(200).json(service);
    }
    catch (error) {
        return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
    }
}
async function getAllServices(req, res) {
    try {
        const services = await prisma_1.default.service.findMany({
            orderBy: { date: "desc" },
            include: { driver: true, client: true },
        });
        const total = services.length;
        const grouped = services.reduce((acc, service) => {
            const dateKey = service.date.toISOString().split("T")[0]; // YYYY-MM-DD
            if (!acc[dateKey]) {
                acc[dateKey] = [];
            }
            acc[dateKey].push(service);
            return acc;
        }, {});
        return res.status(200).json({
            total,
            ...grouped,
        });
    }
    catch (error) {
        return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
    }
}
