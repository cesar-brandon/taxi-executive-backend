import dotenv from "dotenv";
dotenv.config();
import moment from "moment-timezone";
moment.tz.setDefault("UTC");
import express from "express";
import cors from "cors";
import morgan from "morgan";
import fcmRoutes from "@/routes/fcm.routes";
import driversRoutes from "@/routes/drivers.routes";
import managementRoutes from "@/routes/management.routes";
import clientsRoutes from "@/routes/clients.routes";
import "@/workers/service.worker";
import { serverAdapter } from "./config/bullboard";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("tiny"));

app.use("/management", managementRoutes);
app.use("/clients", clientsRoutes);
app.use("/drivers", driversRoutes);
app.use("/fcm", fcmRoutes);
app.use("/services", require("./routes/services.routes").default);

app.get("/", (req, res) => {
  res.json({ message: "Hello from Taxi Executive API!" });
});

app.use("/admin/queues", serverAdapter.getRouter());

export default app;
