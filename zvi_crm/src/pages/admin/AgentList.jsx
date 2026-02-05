import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { connectSocket } from "@/sockets/socket";
import { adminLocationApi } from "@/axios/axios";
import { MapPin, Circle } from "lucide-react";

function timeAgo(date) {
  const diff = Date.now() - new Date(date).getTime();
  const seconds = Math.floor(diff / 1000);

  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours} hr ago`;
}

export default function AgentList() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadInitial();

    const socket = connectSocket();
    socket.on("agent:location", handleLiveUpdate);

    return () => socket.off("agent:location", handleLiveUpdate);
  }, []);

  const loadInitial = async () => {
    try {
      setLoading(true);
      const res = await adminLocationApi.getLiveAgents();

      const formatted = (res.data.data || []).map((l) => ({
        agentId: l.agent_id,
        name: l.agent_name,
        role: l.role,
        updated_at: l.updated_at,
      }));

      setAgents(formatted);
    } catch (err) {
      console.error("Failed to load agents", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLiveUpdate = (data) => {
    setAgents((prev) => {
      const map = new Map(prev.map((a) => [a.agentId, a]));

      map.set(data.agentId, {
        ...(map.get(data.agentId) || {}),
        agentId: data.agentId,
        updated_at: data.ts,
      });

      return Array.from(map.values());
    });
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Live Field Agents
        </h2>
        <span className="text-sm text-gray-500">
          Real-time tracking enabled
        </span>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">
                Agent
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">
                Status
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">
                Last Seen
              </th>
              <th className="px-6 py-4 text-right text-sm font-medium text-gray-600">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {loading && (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                  Loading agents…
                </td>
              </tr>
            )}

            {!loading && agents.length === 0 && (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                  No active agents found
                </td>
              </tr>
            )}

            {!loading &&
              agents.map((a) => {
                const diffMin =
                  (Date.now() - new Date(a.updated_at).getTime()) / 60000;
                const isOnline = diffMin <= 2;

                return (
                  <tr key={a.agentId} className="hover:bg-gray-50">
                    {/* Agent */}
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-800">
                        {a.name || "Unknown Agent"}
                      </div>
                      <div className="text-xs text-gray-500">
                        ID: {a.agentId}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
                          isOnline
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-200 text-gray-600"
                        }`}
                      >
                        <Circle
                          size={8}
                          className={
                            isOnline ? "fill-green-600" : "fill-gray-500"
                          }
                        />
                        {isOnline ? "Online" : "Offline"}
                      </span>
                    </td>

                    {/* Last Seen */}
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {timeAgo(a.updated_at)}
                    </td>

                    {/* Action */}
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => navigate(`/admin/track/${a.agentId}`)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium"
                      >
                        <MapPin size={16} />
                        Track
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
