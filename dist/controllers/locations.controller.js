"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLocations = getLocations;
exports.createLocation = createLocation;
const prisma_1 = __importDefault(require("@/lib/prisma"));
async function getLocations(req, res) {
    try {
        const locations = await prisma_1.default.locations.findMany({
            include: {
                driver: {
                    select: {
                        id: true,
                        name: true,
                        last_name: true,
                        status: true,
                        email: true,
                        phone: true,
                    },
                },
            },
        });
        const activeLocations = locations.filter((loc) => loc.driver.status !== "OUT_OF_SERVICE");
        return res.json(activeLocations);
    }
    catch (error) {
        console.error("❌ Error in getLocations:", error);
        return res.status(500).json({ error: "Error when obtaining locations" });
    }
}
async function createLocation(req, res) {
    try {
        const { driver_id, lat, lng } = req.body;
        const location = await prisma_1.default.locations.upsert({
            where: { driver_id },
            update: { lat, long: lng },
            create: { driver_id, lat, long: lng },
        });
        return res.status(201).json({
            message: "LOCATION_CREATED",
            data: location,
        });
    }
    catch (error) {
        console.error("❌ Error when createLocation:", error);
        return res.status(500).json({ error: "Error when creating location" });
    }
}
