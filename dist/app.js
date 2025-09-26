"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const moment_timezone_1 = __importDefault(require("moment-timezone"));
moment_timezone_1.default.tz.setDefault("UTC");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const fcm_routes_1 = __importDefault(require("@/routes/fcm.routes"));
const drivers_routes_1 = __importDefault(require("@/routes/drivers.routes"));
const management_routes_1 = __importDefault(require("@/routes/management.routes"));
const clients_routes_1 = __importDefault(require("@/routes/clients.routes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, morgan_1.default)("tiny"));
app.use("/management", management_routes_1.default);
app.use("/clients", clients_routes_1.default);
app.use("/drivers", drivers_routes_1.default);
app.use("/fcm", fcm_routes_1.default);
app.get("/", (req, res) => {
    res.json({ message: "Hello from Taxi Executive API!" });
});
exports.default = app;
