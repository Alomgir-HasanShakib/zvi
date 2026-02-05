import User from "../models/user.model.js";
import {
  getAllLastLocations,
  getAgentHistory,
} from "../repositories/location.repository.js";

/**
 * Fetch live agents with enriched user info (name, role)
 * MySQL → location
 * MongoDB → user identity
 */
export async function fetchLiveAgents() {
  // 1️⃣ get last locations (MySQL)
  const locations = await getAllLastLocations();
  if (!locations.length) return [];

  // 2️⃣ collect agentIds
  const agentIds = locations.map((l) => l.agent_id);

  // 3️⃣ fetch ONLY fieldteam users from MongoDB
  const users = await User.find(
    {
      _id: { $in: agentIds },
      role: "fieldteam",
    },
    { name: 1, role: 1 }
  ).lean();

  // 4️⃣ map
  const userMap = new Map(users.map((u) => [u._id.toString(), u]));

  // 5️⃣ merge ONLY fieldteam
  return locations
    .filter((loc) => userMap.has(loc.agent_id))
    .map((loc) => ({
      ...loc,
      agent_name: userMap.get(loc.agent_id).name,
      role: "fieldteam",
    }));
}

/**
 * Fetch agent route history
 */
export async function fetchAgentRoute(agentId, from, to) {
  return await getAgentHistory(agentId, from, to);
}
