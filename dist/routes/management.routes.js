"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const management_controller_1 = require("@/controllers/management.controller");
const auth_middleware_1 = __importDefault(require("@/middlewares/auth.middleware"));
const validator_middleware_1 = require("@/middlewares/validator.middleware");
const management_schema_1 = require("@/schemas/management.schema");
const express_1 = require("express");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.get("/", management_controller_1.getAllServices);
router.get("/:id", management_controller_1.getServiceById);
router.post("/", (0, validator_middleware_1.validateSchema)(management_schema_1.createServiceSchema), management_controller_1.createService);
router.put("/:id", (0, validator_middleware_1.validateSchema)(management_schema_1.createServiceSchema), management_controller_1.updateService);
router.patch("/:id/status", (0, validator_middleware_1.validateSchema)(management_schema_1.updateServiceStatusSchema), management_controller_1.updateServiceStatus);
router.post("/fee", management_controller_1.getEstimatedPrice);
exports.default = router;
