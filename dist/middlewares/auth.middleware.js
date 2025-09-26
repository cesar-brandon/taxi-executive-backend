"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = authMiddleware;
const firebase_1 = __importDefault(require("@/utils/firebase"));
async function authMiddleware(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith("Bearer ")) {
            res.status(401).json({ message: "UNAUTHORIZED" });
            return;
        }
        const idToken = authHeader.split("Bearer ")[1];
        const decodedToken = await firebase_1.default.auth().verifyIdToken(idToken);
        req.user = decodedToken;
        next();
    }
    catch (error) {
        console.error("Error in auth middleware:", error);
        res.status(401).json({ message: "UNAUTHORIZED" });
    }
}
