import { api } from "@/axios/axios";
import { useEffect, useRef } from "react";

export default function useLocationTracker() {
  const workerRef = useRef(null);
  const watchIdRef = useRef(null);
  const retryTimerRef = useRef(null);
  const lastCoordsRef = useRef(null);
  const heartbeatRef = useRef(null);

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token"));
    const trackingEnabled = localStorage.getItem("TRACKING_ENABLED");

    if (!token || !trackingEnabled || !navigator.geolocation) return;

    workerRef.current = new Worker(
      new URL("../workers/location.worker.js", import.meta.url),
      { type: "module" }
    );

    workerRef.current.onmessage = async (e) => {
      try {
        await api.post("/location/ping", e.data);
      } catch (err) {
        console.error("❌ ping failed", err);
      }
    };

    const sendPing = (coords) => {
      workerRef.current?.postMessage({
        latitude: coords.latitude,
        longitude: coords.longitude,
        accuracy: coords.accuracy,
        ts: Date.now(),
      });
    };

    // 1️ movement-based tracking
    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        lastCoordsRef.current = pos.coords;
        sendPing(pos.coords);
      },
      (err) => {
        if (err.code === 2 || err.code === 3) {
          navigator.geolocation.clearWatch(watchIdRef.current);
          retryTimerRef.current = setTimeout(() => {
            watchIdRef.current = navigator.geolocation.watchPosition(
              () => {},
              () => {},
              {}
            );
          }, 3000);
        }
      },
      {
        enableHighAccuracy: false,
        maximumAge: 10000,
        timeout: 20000,
      }
    );

    // 2️heartbeat (force update every 30s)
    heartbeatRef.current = setInterval(() => {
      if (lastCoordsRef.current) {
        sendPing(lastCoordsRef.current);
      }
    }, 15000); // 🔥 every 15 seconds

    return () => {
      if (watchIdRef.current)
        navigator.geolocation.clearWatch(watchIdRef.current);

      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);

      if (heartbeatRef.current) clearInterval(heartbeatRef.current);

      workerRef.current?.terminate();
    };
  }, []);
}
