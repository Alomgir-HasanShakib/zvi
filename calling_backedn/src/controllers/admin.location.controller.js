import {
  fetchLiveAgents,
  fetchAgentRoute,
} from "../services/admin.location.service.js";

export async function getLiveAgents(req, res) {
  const data = await fetchLiveAgents();
  res.json({ success: true, data });
}

export async function getAgentHistory(req, res) {
  if (!["admin", "superadmin"].includes(req.user.role)) {
    return res.status(403).json({ success: false });
  }

  const { agentId } = req.params;
  const { from, to } = req.query;

  const data = await fetchAgentRoute(agentId, from, to);
  res.json({ success: true, data });
}
