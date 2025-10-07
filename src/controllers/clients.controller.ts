import { Request } from "@/middlewares/auth.middleware";
import { Response } from "express";
import prisma from "@/lib/prisma";

export const getAllClients = async (req: Request, res: Response) => {
  try {
    const clients = await prisma.client.findMany();
    return res.status(200).json(clients);
  } catch (error) {
    return res.status(500).json({ message: "ERROR_FETCHING_CLIENTS" });
  }
};

export const getClientById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const client = await prisma.client.findUnique({
      where: { id: Number(id) },
    });
    if (!client) {
      return res.status(404).json({ message: "CLIENT_NOT_FOUND" });
    }
    return res.status(200).json(client);
  } catch (error) {
    return res.status(500).json({ message: "ERROR_FETCHING_CLIENT" });
  }
};

export const createClient = async (req: Request, res: Response) => {
  const {
    name,
    email,
    phone,
    prefix,
    last_name,
    info,
    address,
    secondary_address,
    additional_info,
  } = req.body;
  try {
    const newClient = await prisma.client.create({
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
  } catch (error) {
    return res.status(500).json({ message: "ERROR_CREATING_CLIENT" });
  }
};

export const updateClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const existingClient = await prisma.client.findUnique({
      where: { id: Number(id) },
    });

    if (!existingClient) {
      return res.status(404).json({ message: "CLIENT_NOT_FOUND" });
    }

    const data = Object.fromEntries(
      Object.entries(req.body).filter(([_, v]) => v !== undefined)
    );

    const updatedClient = await prisma.client.update({
      where: { id: Number(id) },
      data,
    });

    return res.status(200).json(updatedClient);
  } catch (error) {
    return res.status(500).json({ message: "ERROR_UPDATING_CLIENT" });
  }
};
