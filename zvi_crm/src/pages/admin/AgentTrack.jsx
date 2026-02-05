import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { connectSocket } from "@/sockets/socket";
import { adminLocationApi } from "@/axios/axios";
import SingleAgentMap from "@/components/maps/SingleAgentMap";
import { MapPin, Activity } from "lucide-react";

/* distance helper (frontend noise guard) */
function distance(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (v) => (v * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function AgentTrack() {
  const { agentId } = useParams();
  const [points, setPoints] = useState([]);
  const [agentInfo, setAgentInfo] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const socketRef = useRef(null);

  useEffect(() => {
    loadInitial();

    socketRef.current = connectSocket();
    socketRef.current.on("agent:location", handleLiveUpdate);

    return () => {
      socketRef.current?.off("agent:location", handleLiveUpdate);
    };
  }, [agentId]);

  const handleLiveUpdate = (data) => {
    if (
      data.agentId !== agentId &&
      data.agent_id !== agentId
    )
      return;

    setLastUpdate(data.ts || Date.now());

    setPoints((prev) => {
      if (!prev.length) {
        return [
          {
            latitude: data.latitude,
            longitude: data.longitude,
          },
        ];
      }

      const last = prev[prev.length - 1];
      const d = distance(
        last.latitude,
        last.longitude,
        data.latitude,
        data.longitude
      );

      // frontend noise filter
      if (d < 40) return prev;

      const next = [
        ...prev,
        {
          latitude: data.latitude,
          longitude: data.longitude,
        },
      ];

      // keep last 25 points only (smooth polyline)
      return next.slice(-25);
    });
  };

  const loadInitial = async () => {
    try {
      // 1️⃣ history
      const hist = await adminLocationApi.getAgentHistory(
        agentId,
        "2020-01-01",
        new Date().toISOString()
      );

      if (hist.data.data?.length) {
        setPoints(hist.data.data);
      }

      // 2️⃣ agent info + last snapshot
      const live = await adminLocationApi.getLiveAgents();
      const last = live.data.data.find(
        (l) => l.agent_id === agentId
      );

      if (last) {
        setAgentInfo({
          name: last.agent_name,
          role: last.role,
        });

        setLastUpdate(last.updated_at);

        if (!hist.data.data?.length) {
          setPoints([
            {
              latitude: last.latitude,
              longitude: last.longitude,
            },
          ]);
        }
      }
    } catch (err) {
      console.error("Failed to load agent tracking data", err);
    }
  };

  const isOnline =
    lastUpdate &&
    (Date.now() - new Date(lastUpdate).getTime()) / 60000 <= 2;

  return (
    <div className="p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between bg-white rounded-xl border p-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            {agentInfo?.name || "Agent Tracking"}
          </h2>
          <p className="text-sm text-gray-500">
            ID: {agentId}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
              isOnline
                ? "bg-green-100 text-green-700"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            <Activity size={14} />
            {isOnline ? "Live" : "Offline"}
          </span>

          <div className="text-right">
            <div className="text-xs text-gray-500">
              Last update
            </div>
            <div className="text-sm font-medium text-gray-700">
              {lastUpdate
                ? new Date(lastUpdate).toLocaleTimeString()
                : "--"}
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="bg-white rounded-xl border overflow-hidden">
        {points.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            No location data available
          </div>
        ) : (
          <SingleAgentMap points={points} />
        )}
      </div>
    </div>
  );
}
