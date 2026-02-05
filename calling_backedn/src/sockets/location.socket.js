import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import logger from "../utils/logger.js";

let ioRef = null;

export function initLocationSocket(io) {
  ioRef = io;

  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Unauthorized"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select("_id role");

      if (!user) return next(new Error("Unauthorized"));

      socket.user = {
        id: user._id.toString(),
        role: user.role,
      };

      next();
    } catch (err) {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    if (["admin", "superadmin"].includes(socket.user.role)) {
      socket.join("ADMIN_ROOM");
    }

    logger.info(`Socket connected: ${socket.user.id} (${socket.user.role})`);
  });
}

export function emitLiveLocation(payload) {
  if (!ioRef) return;
  if (!payload?.agentId) return;
  ioRef.to("ADMIN_ROOM").emit("agent:location", payload);
}
