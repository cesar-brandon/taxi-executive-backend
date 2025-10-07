"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const clients_controller_1 = require("@/controllers/clients.controller");
const auth_middleware_1 = __importDefault(require("@/middlewares/auth.middleware"));
const validator_middleware_1 = require("@/middlewares/validator.middleware");
const client_schema_1 = require("@/schemas/client.schema");
const express_1 = require("express");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.get("/", clients_controller_1.getAllClients);
router.get("/:id", clients_controller_1.getClientById);
router.post("/", (0, validator_middleware_1.validateSchema)(client_schema_1.createClientSchema), clients_controller_1.createClient);
router.patch("/:id", (0, validator_middleware_1.validateSchema)(client_schema_1.updateClientSchema), clients_controller_1.updateClient);
exports.default = router;
