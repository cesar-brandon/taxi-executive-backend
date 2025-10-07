"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateClient = exports.createClient = exports.getClientById = exports.getAllClients = void 0;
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
const getClientById = async (req, res) => {
    const { id } = req.params;
    try {
        const client = await prisma_1.default.client.findUnique({
            where: { id: Number(id) },
        });
        if (!client) {
            return res.status(404).json({ message: "CLIENT_NOT_FOUND" });
        }
        return res.status(200).json(client);
    }
    catch (error) {
        return res.status(500).json({ message: "ERROR_FETCHING_CLIENT" });
    }
};
exports.getClientById = getClientById;
const createClient = async (req, res) => {
    const { name, email, phone, prefix, last_name, info, address, secondary_address, additional_info, } = req.body;
    try {
        const newClient = await prisma_1.default.client.create({
            data: {
                name,
                email,
                phone,
                prefix,
                last_name,
                info,
                address,
                secondary_address,
                additional_info,
            },
        });
        return res.status(201).json(newClient);
    }
    catch (error) {
        return res.status(500).json({ message: "ERROR_CREATING_CLIENT" });
    }
};
exports.createClient = createClient;
const updateClient = async (req, res) => {
    try {
        const { id } = req.params;
        const existingClient = await prisma_1.default.client.findUnique({
            where: { id: Number(id) },
        });
        if (!existingClient) {
            return res.status(404).json({ message: "CLIENT_NOT_FOUND" });
        }
        const data = Object.fromEntries(Object.entries(req.body).filter(([_, v]) => v !== undefined));
        const updatedClient = await prisma_1.default.client.update({
            where: { id: Number(id) },
            data,
        });
        return res.status(200).json(updatedClient);
    }
    catch (error) {
        return res.status(500).json({ message: "ERROR_UPDATING_CLIENT" });
    }
};
exports.updateClient = updateClient;
