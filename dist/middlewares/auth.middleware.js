"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = authMiddleware;
const firebase_1 = __importDefault(require("@/utils/firebase"));
const prisma_1 = __importDefault(require("@/lib/prisma"));
async function authMiddleware(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith("Bearer ")) {
            res.status(401).json({ message: "UNAUTHORIZED" });
            return;
        }
        const idToken = authHeader.split("Bearer ")[1];
        const decodedToken = await firebase_1.default.auth().verifyIdToken(idToken);
        const user = await prisma_1.default.driver.findUnique({
            where: { firebase_uid: decodedToken.uid },
        });
        if (!user) {
            res.status(401).json({ message: "UNAUTHORIZED" });
            return;
        }
        req.user = user;
        next();
    }
    catch (error) {
        console.error("Error in auth middleware:", error);
        res.status(401).json({ message: "UNAUTHORIZED" });
    }
}
