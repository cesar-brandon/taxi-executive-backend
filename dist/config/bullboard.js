"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serverAdapter = void 0;
const express_1 = require("@bull-board/express");
const api_1 = require("@bull-board/api");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const service_queue_1 = require("@/queues/service.queue");
const serverAdapter = new express_1.ExpressAdapter();
exports.serverAdapter = serverAdapter;
serverAdapter.setBasePath("/admin/queues");
(0, api_1.createBullBoard)({
    queues: [new bullMQAdapter_1.BullMQAdapter(service_queue_1.serviceQueue)],
    serverAdapter,
});
