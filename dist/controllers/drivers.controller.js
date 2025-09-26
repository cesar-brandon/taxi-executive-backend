"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllDrivers = void 0;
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
