"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateDriverLocation = exports.getCurrentDriver = exports.getAvailableDriver = exports.driverAvailable = exports.getAllDrivers = void 0;
exports.getLatestService = getLatestService;
const prisma_1 = __importDefault(require("@/lib/prisma"));
const getAllDrivers = async (req, res) => {
    try {
        const drivers = await prisma_1.default.driver.findMany();
        return res.status(200).json(drivers);
    }
    catch (error) {
        return res.status(500).json({ message: "ERROR_FETCHING_DRIVERS" });
    }
};
exports.getAllDrivers = getAllDrivers;
const driverAvailable = async (req, res) => {
    const { status } = req.body;
    const userId = req.user?.id;
    if (userId === undefined) {
        return res.status(401).json({ message: "UNAUTHORIZED" });
    }
    try {
        await prisma_1.default.driver.update({
            where: { id: userId },
            data: { status },
        });
        return res.status(200).json({ message: "STATUS_UPDATED" });
    }
    catch (error) {
        return res.status(500).json({ message: "ERROR_UPDATING_STATUS" });
    }
};
exports.driverAvailable = driverAvailable;
const getAvailableDriver = async (req, res) => {
    try {
        const user = req.user;
        const driver = await prisma_1.default.driver.findUnique({
            where: { status: "AVAILABLE", id: user?.id },
        });
        return res.status(200).json({
            status: driver?.status || "OUT_OF_SERVICE",
        });
    }
    catch (error) {
        return res.status(500).json({ message: "ERROR_FETCHING_DRIVERS" });
    }
};
exports.getAvailableDriver = getAvailableDriver;
const getCurrentDriver = async (req, res) => {
    try {
        const user = req.user;
        const driver = await prisma_1.default.driver.findUnique({
            where: { id: user?.id },
        });
        if (!driver) {
            return res.status(404).json({ message: "DRIVER_NOT_FOUND" });
        }
        return res.status(200).json(driver);
    }
    catch (error) {
        return res.status(500).json({ message: "ERROR_FETCHING_DRIVER" });
    }
};
exports.getCurrentDriver = getCurrentDriver;
const updateDriverLocation = async (req, res) => {
    const { lat, lng } = req.body;
    const userId = req.user?.id;
    if (userId === undefined) {
        return res.status(401).json({ message: "UNAUTHORIZED" });
    }
    try {
        const driver = await prisma_1.default.driver.findUnique({
            where: { id: userId },
        });
        if (!driver) {
            return res.status(404).json({ message: "DRIVER_NOT_FOUND" });
        }
    }
    catch (error) {
        return res.status(500).json({ message: "ERROR_UPDATING_LOCATION" });
    }
    try {
        await prisma_1.default.locations.create({
            data: {
                driver_id: userId,
                lat,
                long: lng,
            },
        });
        return res.status(200).json({ message: "LOCATION_UPDATED" });
    }
    catch (error) {
        return res.status(500).json({ message: "ERROR_UPDATING_LOCATION" });
    }
};
exports.updateDriverLocation = updateDriverLocation;
async function getLatestService(req, res) {
    // Obtiene el próximo servicio no CANCELED ni COMPLETED asignado al conductor, el más cercano en el tiempo a la fecha actual
    try {
        const userId = req.user?.id;
        if (userId === undefined) {
            return res.status(401).json({ message: "UNAUTHORIZED" });
        }
        const service = await prisma_1.default.service.findFirst({
            where: {
                driver_id: userId,
                status: {
                    notIn: ["CANCELED", "COMPLETED", "REJECTED"],
                },
                date: {
                    gte: new Date().toISOString(), // Mayor o igual a la fecha actual
                },
            },
            orderBy: {
                date: "asc",
            },
            include: {
                client: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                    },
                },
            },
        });
        console.log(service);
        if (!service) {
            return res.status(404).json({ message: "NO_UPCOMING_SERVICE" });
        }
        return res.status(200).json(service);
    }
    catch (error) {
        return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
    }
}
