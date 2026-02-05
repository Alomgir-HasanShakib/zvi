import {
  getLastLocation,
  upsertLastLocation,
  insertLocationHistory,
} from "../repositories/location.repository.js";
import { distanceInMeters } from "../utils/geo.js";

export async function processLocationPing(agentId, payload) {
  if (!agentId) return;
  const { latitude, longitude, accuracy } = payload;

  // 1️basic validation
  if (typeof latitude !== "number" || typeof longitude !== "number") {
    return;
  }

  // 2️HARD accuracy filter (desktop-safe)
  if (accuracy && accuracy > 1000) {
    // ❌ too noisy, ignore completely
    return;
  }

  const last = await getLastLocation(agentId);

  // 3️ always update LAST location (for live marker)
  await upsertLastLocation({
    agentId,
    latitude,
    longitude,
    accuracy,
  });

  // 4️ history rules (important)
  if (!last) {
    await insertLocationHistory({
      agentId,
      latitude,
      longitude,
      accuracy,
    });
    return;
  }

  const distance = distanceInMeters(
    last.latitude,
    last.longitude,
    latitude,
    longitude
  );

  // 5️ movement threshold
  const MIN_DISTANCE = 60; // meters (desktop-friendly)

  if (distance < MIN_DISTANCE) {
    //  fake movement (GPS drift)
    return;
  }

  // ✅ real movement
  await insertLocationHistory({
    agentId,
    latitude,
    longitude,
    accuracy,
  });
}
