"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const drivers_controller_1 = require("@/controllers/drivers.controller");
const auth_middleware_1 = __importDefault(require("@/middlewares/auth.middleware"));
const validator_middleware_1 = require("@/middlewares/validator.middleware");
const driver_schema_1 = require("@/schemas/driver.schema");
const express_1 = require("express");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.get("/", drivers_controller_1.getAllDrivers);
router.patch("/available", (0, validator_middleware_1.validateSchema)(driver_schema_1.driverAvailableSchema), drivers_controller_1.driverAvailable);
router.get("/available", drivers_controller_1.getAvailableDriver);
router.get("/current", drivers_controller_1.getCurrentDriver);
router.post("/location", (0, validator_middleware_1.validateSchema)(driver_schema_1.driverLocationSchema), drivers_controller_1.updateDriverLocation);
router.get("/latest", drivers_controller_1.getLatestService);
exports.default = router;
