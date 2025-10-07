"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateService = void 0;
exports.getServiceById = getServiceById;
exports.getAllServices = getAllServices;
const prisma_1 = __importDefault(require("@/lib/prisma"));
async function getServiceById(req, res) {
    try {
        const { id } = req.params;
        const serviceId = parseInt(id, 10);
        if (isNaN(serviceId)) {
            return res.status(400).json({ message: "INVALID_SERVICE_ID" });
        }
        const service = await prisma_1.default.service.findUnique({
            where: { id: serviceId, driver_id: req.user?.id },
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
        const user = req.user;
        const services = await prisma_1.default.service.findMany({
            orderBy: { date: "desc" },
            include: { driver: true, client: true },
            where: user ? { driver_id: req.user?.id } : {},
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
const updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const serviceId = parseInt(id, 10);
        if (isNaN(serviceId)) {
            return res.status(400).json({ message: "INVALID_SERVICE_ID" });
        }
        const existingService = await prisma_1.default.service.findUnique({
            where: { id: serviceId, driver_id: req.user?.id },
        });
        if (!existingService) {
            return res.status(404).json({ message: "SERVICE_NOT_FOUND" });
        }
        const updatedService = await prisma_1.default.service.update({
            where: { id: serviceId },
            data: req.body,
        });
        return res.status(200).json(updatedService);
    }
    catch (error) {
        return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
    }
};
exports.updateService = updateService;
