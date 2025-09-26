"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllClients = void 0;
const prisma_1 = __importDefault(require("@/lib/prisma"));
const getAllClients = async (req, res) => {
    try {
        const clients = await prisma_1.default.client.findMany();
        return res.status(200).json(clients);
    }
    catch (error) {
        return res.status(500).json({ message: "ERROR_FETCHING_CLIENTS" });
    }
};
exports.getAllClients = getAllClients;
