"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const drivers_controller_1 = require("@/controllers/drivers.controller");
const express_1 = require("express");
const router = (0, express_1.Router)();
router.get("/", drivers_controller_1.getAllDrivers);
exports.default = router;
