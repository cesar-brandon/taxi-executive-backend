"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const services_controller_1 = require("@/controllers/services.controller");
const auth_middleware_1 = __importDefault(require("@/middlewares/auth.middleware"));
const validator_middleware_1 = require("@/middlewares/validator.middleware");
const service_schema_1 = require("@/schemas/service.schema");
const express_1 = require("express");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.get("/", services_controller_1.getAllServices);
router.get("/:id", services_controller_1.getServiceById);
router.patch("/:id", (0, validator_middleware_1.validateSchema)(service_schema_1.updateServiceSchema), services_controller_1.updateService);
exports.default = router;
