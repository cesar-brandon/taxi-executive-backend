"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const clients_controller_1 = require("@/controllers/clients.controller");
const express_1 = require("express");
const router = (0, express_1.Router)();
router.get("/", clients_controller_1.getAllClients);
exports.default = router;
