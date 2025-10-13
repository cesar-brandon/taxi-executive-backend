"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateServiceStatus = void 0;
exports.createService = createService;
exports.getServiceById = getServiceById;
exports.getAllServices = getAllServices;
exports.updateService = updateService;
exports.getEstimatedPrice = getEstimatedPrice;
const prisma_1 = __importDefault(require("@/lib/prisma"));
const redis_1 = require("@/lib/redis");
const firebase_1 = __importDefault(require("@/utils/firebase"));
const service_queue_1 = require("@/queues/service.queue");
const calcPrice_1 = __importDefault(require("@/utils/calcPrice"));
const moment_timezone_1 = __importDefault(require("moment-timezone"));
async function createService(req, res) {
    try {
        if (req.user?.is_admin !== true) {
            return res.status(403).json({ message: "DRIVER_NOT_ADMIN" });
        }
        const { client_id, driver_id, origin_lat, origin_lng, origin_address, destination_lat, destination_lng, destination_address, payment_method, date, comment, amount_type, amount_value, is_inmediate, is_van, is_airport, flight_number, num_passengers, num_luggage, luggage_type, } = req.body;
        // 🧩 Validar cliente
        const client = await prisma_1.default.client.findUnique({
            where: { id: client_id },
        });
        if (!client) {
            return res.status(400).json({ message: "INVALID_CLIENT_ID" });
        }
        // 🧩 Validar driver (si aplica)
        let driver = null;
        if (driver_id) {
            driver = await prisma_1.default.driver.findUnique({
                where: { id: driver_id },
            });
            if (!driver) {
                return res.status(400).json({ message: "INVALID_DRIVER_ID" });
            }
        }
        // 🧩 Generar fecha: si es inmediato => ahora
        const dateDb = is_inmediate
            ? new Date()
            : date
                ? new Date(date)
                : new Date();
        console.log(dateDb);
        // 🧩 Estructura de ubicaciones
        const origin = {
            address: origin_address,
            lat: origin_lat,
            lng: origin_lng,
        };
        const destination = {
            address: destination_address,
            lat: destination_lat,
            lng: destination_lng,
        };
        // 🧩 Crear servicio en BD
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
                is_inmediate,
                is_van,
                is_airport,
                ...(amount_type === "ESTIMATED" && { price: amount_value }),
                ...(amount_type === "CLOSED" && { fixed_price: amount_value }),
                // 🧩 Campos aeropuerto
                ...(is_airport && {
                    flight_number,
                    num_passengers,
                    num_luggage,
                    luggage_type,
                }),
            },
        });
        // 🧩 Notificar o agendar servicio
        if (driver_id && driver !== null) {
            try {
                const redis = await (0, redis_1.getRedisClient)();
                const token = await redis.get(`fcm:${driver.firebase_uid}`);
                if (token) {
                    await firebase_1.default.messaging().send({
                        token,
                        notification: {
                            title: "Nuevo servicio asignado",
                            body: `Tienes un nuevo viaje asignado para ${client.name} el ${dateDb.toLocaleString()}`,
                        },
                        data: { serviceId: newService.id.toString() },
                    });
                    console.log(`📨 Notification sent to driver ${driver.id}`);
                }
                else {
                    console.warn(`⚠️ Driver ${driver.id} sin FCM token`);
                }
            }
            catch (notifyError) {
                console.error("❌ Error notificando al driver:", notifyError);
            }
        }
        else {
            console.log("🕓 Servicio sin conductor, creando job programado");
            const executeAt = new Date(dateDb.getTime() - 60 * 60 * 1000);
            const delay = executeAt.getTime() - Date.now();
            await service_queue_1.serviceQueue.add("unassignedDriver", { serviceId: newService.id }, { delay: Math.max(delay, 0), removeOnComplete: true });
        }
        return res
            .status(201)
            .json({ message: "SERVICE_CREATED", id: newService.id });
    }
    catch (error) {
        console.error("❌ Error creating service:", error);
        return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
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
            const madridDate = (0, moment_timezone_1.default)(service.date)
                .tz("Europe/Madrid")
                .format("YYYY-MM-DD");
            const dateKey = madridDate;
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
async function updateService(req, res) {
    try {
        const { id } = req.params;
        const serviceId = parseInt(id, 10);
        if (isNaN(serviceId)) {
            return res.status(400).json({ message: "INVALID_SERVICE_ID" });
        }
        const existingService = await prisma_1.default.service.findUnique({
            where: { id: serviceId },
        });
        if (!existingService) {
            return res.status(404).json({ message: "SERVICE_NOT_FOUND" });
        }
        const { driver_id, origin_lat, origin_lng, origin_address, destination_lat, destination_lng, destination_address, payment_method, date, comment, status, } = req.body;
        // ✅ Verificar si el conductor existe (si se envía driver_id)
        let driver = null;
        if (driver_id) {
            driver = await prisma_1.default.driver.findUnique({
                where: { id: driver_id },
            });
            if (!driver) {
                return res.status(400).json({ message: "INVALID_DRIVER_ID" });
            }
        }
        // ✅ Si antes no había driver y ahora sí, el estado pasa a ASSIGNED
        let newStatus = status || existingService.status;
        if (!existingService.driver_id && driver_id) {
            newStatus = "ASSIGNED";
        }
        const origin = origin_lat && origin_lng
            ? {
                address: origin_address,
                lat: origin_lat,
                lng: origin_lng,
            }
            : undefined;
        const destination = destination_lat && destination_lng
            ? {
                address: destination_address,
                lat: destination_lat,
                lng: destination_lng,
            }
            : undefined;
        const dateDb = date ? new Date(date) : undefined;
        // ✅ Actualizar servicio
        const updatedService = await prisma_1.default.service.update({
            where: { id: serviceId },
            data: {
                driver_id: driver_id !== null ? driver_id : null,
                origin: origin !== undefined ? origin : existingService.origin ?? undefined,
                destination: destination !== undefined
                    ? destination
                    : existingService.destination ?? undefined,
                payment_method: payment_method || existingService.payment_method,
                date: dateDb || existingService.date,
                comments: comment !== undefined ? comment : existingService.comments,
                status: newStatus,
            },
        });
        // ✅ Notificar administradores del cambio
        const drivers = await prisma_1.default.driver.findMany({
            where: { is_admin: true },
        });
        const driversFirebaseUids = drivers
            .map((d) => d.firebase_uid)
            .filter((uid) => !!uid);
        try {
            const redis = await (0, redis_1.getRedisClient)();
            const tokens = await Promise.all(driversFirebaseUids.map((uid) => redis.get(`fcm:${uid}`)));
            const validTokens = tokens.filter((token) => !!token);
            if (validTokens.length > 0) {
                const assignedMessage = !existingService.driver_id && driver_id
                    ? `El servicio #${existingService.id} ha sido asignado al conductor ${driver?.name || "desconocido"}.`
                    : `El servicio #${existingService.id} ha sido actualizado por ${req.user?.name || "un administrador"}.`;
                await firebase_1.default.messaging().sendEachForMulticast({
                    tokens: validTokens,
                    notification: {
                        title: "Servicio actualizado",
                        body: assignedMessage,
                    },
                    data: {
                        serviceId: existingService.id.toString(),
                    },
                });
                console.log(`📩 Notificación enviada a ${validTokens.length} administradores por actualización de servicio #${existingService.id}`);
            }
            else {
                console.warn("⚠️ No se encontraron administradores con token FCM.");
            }
        }
        catch (notifyError) {
            console.error("❌ Error al notificar administradores:", notifyError);
        }
        return res.status(200).json(updatedService);
    }
    catch (error) {
        console.error("❌ Error en updateService:", error);
        return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
    }
}
const updateServiceStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const serviceId = parseInt(id, 10);
        if (isNaN(serviceId)) {
            return res.status(400).json({ message: "INVALID_SERVICE_ID" });
        }
        const existingService = await prisma_1.default.service.findUnique({
            where: { id: serviceId },
            include: { driver: true, client: true },
        });
        if (!existingService) {
            return res.status(404).json({ message: "SERVICE_NOT_FOUND" });
        }
        const { status, observations } = req.body;
        // Función auxiliar para duplicar el servicio sin conductor
        const duplicateService = async () => {
            return await prisma_1.default.service.create({
                data: {
                    client_id: existingService.client_id,
                    driver_id: null,
                    origin: existingService.origin,
                    destination: existingService.destination,
                    status: "UNASSIGNED",
                    price: existingService.price,
                    fixed_price: existingService.fixed_price,
                    charged_amount: null,
                    invoiced_amount: null,
                    payment_method: existingService.payment_method,
                    paid: false,
                    date: existingService.date,
                    is_inmediate: existingService.is_inmediate,
                    time_to_origin: null,
                    wait_time: null,
                    comments: existingService.comments,
                    observations: null,
                    incidents: null,
                },
            });
        };
        // Función auxiliar para notificar a administradores
        const notifyAdmins = async (title, body, serviceId, type) => {
            try {
                const drivers = await prisma_1.default.driver.findMany({
                    where: { is_admin: true },
                });
                const redis = await (0, redis_1.getRedisClient)();
                const driversFirebaseUids = drivers
                    .map((d) => d.firebase_uid)
                    .filter((uid) => !!uid);
                const tokens = await Promise.all(driversFirebaseUids.map((uid) => redis.get(`fcm:${uid}`)));
                const validTokens = tokens.filter((token) => !!token);
                if (validTokens.length > 0) {
                    await firebase_1.default.messaging().sendEachForMulticast({
                        tokens: validTokens,
                        notification: { title, body },
                        data: {
                            serviceId: serviceId.toString(),
                            type,
                        },
                    });
                    console.log(`📩 Notificación enviada a ${validTokens.length} administradores [${type}]`);
                }
                else {
                    console.warn("⚠️ No se encontraron administradores con token FCM.");
                }
            }
            catch (notifyError) {
                console.error("❌ Error al notificar administradores:", notifyError);
            }
        };
        // 🔹 Si el servicio fue CANCELADO, RECHAZADO o COMPLETADO → liberar conductor
        const shouldReleaseDriver = status === "CANCELED" || status === "REJECTED" || status === "COMPLETED";
        // 🔹 Caso: CANCELADO o RECHAZADO → Duplicar sin conductor y notificar admins
        if (status === "REJECTED") {
            const updatedService = await prisma_1.default.service.update({
                where: { id: serviceId },
                data: {
                    status,
                    observations: observations ?? null,
                },
            });
            // Si tiene conductor → volver a AVAILABLE
            if (shouldReleaseDriver && existingService.driver_id) {
                await prisma_1.default.driver.update({
                    where: { id: existingService.driver_id },
                    data: { status: "AVAILABLE" },
                });
                console.log(`🚗 Driver ${existingService.driver_id} liberado (status = AVAILABLE)`);
            }
            // Duplicar servicio
            const duplicatedService = await duplicateService();
            console.log("Service created without assigned driver, creating a job");
            const executeAt = new Date(duplicatedService.date.getTime() - 60 * 60 * 1000);
            const delay = executeAt.getTime() - Date.now();
            await service_queue_1.serviceQueue.add("unassignedDriver", { serviceId: duplicatedService.id }, {
                delay: Math.max(delay, 0),
                removeOnComplete: true,
            });
            // Determinar título y tipo de notificación
            const title = status === "CANCELED" ? "Servicio cancelado" : "Servicio rechazado";
            const body = status === "CANCELED"
                ? `El conductor ${existingService.driver?.name || "desconocido"} canceló el servicio #${existingService.id}.`
                : `El conductor ${existingService.driver?.name || "desconocido"} rechazó el servicio #${existingService.id}.`;
            const type = status === "CANCELED" ? "SERVICE_REASSIGNMENT" : "SERVICE_REJECTED";
            await notifyAdmins(title, body, duplicatedService.id, type);
            return res.status(200).json({
                message: status === "CANCELED"
                    ? "SERVICE_CANCELED_AND_DUPLICATED"
                    : "SERVICE_REJECTED_AND_DUPLICATED",
                updatedService,
                newService: duplicatedService,
            });
        }
        // 🔹 Caso: COMPLETADO → marcar conductor como AVAILABLE también
        if (status === "COMPLETED" && existingService.driver_id) {
            await prisma_1.default.driver.update({
                where: { id: existingService.driver_id },
                data: { status: "AVAILABLE" },
            });
            console.log(`✅ Servicio completado. Driver ${existingService.driver_id} ahora AVAILABLE`);
        }
        // 🔹 Cualquier otro estado → actualización normal
        const updatedService = await prisma_1.default.service.update({
            where: { id: serviceId },
            data: req.body,
        });
        return res.status(200).json(updatedService);
    }
    catch (error) {
        console.error("❌ Error in updateServiceStatus:", error);
        return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
    }
};
exports.updateServiceStatus = updateServiceStatus;
async function getEstimatedPrice(req, res) {
    try {
        const { type, coords } = req.body;
        if (!type || (type !== "CAR" && type !== "VAN")) {
            return res.status(400).json({ message: "INVALID_VEHICLE_TYPE" });
        }
        if (!coords || !Array.isArray(coords) || coords.length < 2) {
            return res.status(400).json({ message: "INVALID_COORDINATES" });
        }
        const price = await (0, calcPrice_1.default)(type, coords);
        return res.status(200).json({ estimatedPrice: price });
    }
    catch (error) {
        console.error("❌ Error calculating estimated price:", error);
        return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
    }
}
