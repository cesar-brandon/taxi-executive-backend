"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fcm_controller_1 = require("@/controllers/fcm.controller");
const auth_middleware_1 = __importDefault(require("@/middlewares/auth.middleware"));
const express_1 = require("express");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.post("/register", fcm_controller_1.registerToken);
exports.default = router;
