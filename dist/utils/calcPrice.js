"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMadridStatus = getMadridStatus;
exports.default = calculatePrice;
const prisma_1 = __importDefault(require("@/lib/prisma"));
const moment_timezone_1 = __importDefault(require("moment-timezone"));
require("moment-holiday");
function getMadridStatus() {
    const now = (0, moment_timezone_1.default)().tz("Europe/Madrid");
    const dayOfWeek = now.isoWeekday(); // 1 = Lunes, 7 = Domingo
    const hour = now.hour();
    const isWeekday = dayOfWeek >= 1 && dayOfWeek <= 5;
    const isWorkingHour = hour >= 7 && hour < 21;
    // 👇 "ES" usa festivos nacionales, puedes registrar locales también
    const isHoliday = now.isHoliday?.("ES") || false;
    if (isWeekday && isWorkingHour && !isHoliday) {
        return "DEFAULT";
    }
    return "HOLIDAY";
}
async function calculatePrice(type, coords) {
    const status = getMadridStatus();
    const fees = await prisma_1.default.fees.findFirst({
        where: {
            type,
            period: status,
        },
    });
    console.log(fees);
    if (!fees) {
        throw new Error("Fees not found");
    }
    // Calculate price based on coordinates and fees
    const distance = calculateDistance(coords);
    const price = distance * fees.km_price;
    const finalPrice = fees.min_price + price;
    const finalPriceRounded = Math.round(finalPrice * 100) / 100; // Redondear a 2 decimales
    return finalPriceRounded;
}
function calculateDistance(coords) {
    if (coords.length < 2)
        return 0;
    const R = 6371; // 🌍 Radio medio de la Tierra en kilómetros
    let totalDistance = 0;
    for (let i = 0; i < coords.length - 1; i++) {
        const { lat: lat1, lng: lon1 } = coords[i];
        const { lat: lat2, lng: lon2 } = coords[i + 1];
        // Convertir grados a radianes
        const toRad = (value) => (value * Math.PI) / 180;
        const dLat = toRad(lat2 - lat1);
        const dLon = toRad(lon2 - lon1);
        const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c; // distancia entre los dos puntos en km
        totalDistance += distance;
    }
    return totalDistance; // en km
}
