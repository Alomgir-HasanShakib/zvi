import express from "express";
import { Server } from "socket.io";
import http from "http";
import dotenv from "dotenv";
import connectDB from "./config/database.js";
import configureExpress from "./config/express.js";
import configureRoutes from "./config/routes.js";
import logger from "./utils/logger.js";
import runJobScheduler from "./cron/job.scheduler.js";
import { initLocationSocket } from "./sockets/location.socket.js";

// Load env vars
dotenv.config();

const app = express();
const server = http.createServer(app);

// Connect to MongoDB
await connectDB();

// Configure Express middleware
configureExpress(app);

// Configure routes
configureRoutes(app);

runJobScheduler();

// socket

export const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Init socket logic
initLocationSocket(io);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  logger.info(
    `Deflux Neo API Server running in ${process.env.NODE_ENV} mode on port ${PORT}`
  );
});

export default app;
