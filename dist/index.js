"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const redis_1 = require("./lib/redis");
const port = process.env.PORT || 3000;
async function main() {
    try {
        try {
            await (0, redis_1.getRedisClient)();
        }
        catch (err) {
            console.error("Redis not available:", err);
        }
        app_1.default.listen(port, () => {
            console.log(`[server]: Server is running at http://localhost:${port}`);
            console.log(`Environment: ${process.env.NODE_ENV}`);
        });
    }
    catch (error) {
        console.error("Server error:", error);
    }
}
main();
