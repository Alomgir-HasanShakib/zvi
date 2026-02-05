import { processLocationPing } from "../services/location.service.js";
import { emitLiveLocation } from "../sockets/location.socket.js";
import logger from "../utils/logger.js";

export async function locationPing(req, res) {
  try {
    // 🔒 ONLY FIELD TEAM CAN SEND LOCATION
    if (req.user.role !== "fieldteam") {
      return res.json({ success: true }); // silently ignore
    }

    const agentId = req.user._id.toString();
    const { latitude, longitude, accuracy } = req.body;

    await processLocationPing(agentId, {
      latitude,
      longitude,
      accuracy,
    });

    emitLiveLocation({
      agentId,
      latitude,
      longitude,
      accuracy,
      ts: Date.now(),
    });

    return res.json({ success: true });
  } catch (err) {
    logger.error("❌ Location ping error", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}
