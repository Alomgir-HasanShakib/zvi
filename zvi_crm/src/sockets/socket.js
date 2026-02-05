import { io } from "socket.io-client";

let socket = null;
let connected = false;

export const connectSocket = () => {
  if (!socket) {
    const token = JSON.parse(localStorage.getItem("token"));

    socket = io(import.meta.env.VITE_SOCKET_URL, {
      path: "/socket.io",
      transports: ["websocket"],
      auth: { token },
    });

    socket.on("connect", () => {
      connected = true;
      console.log("🟢 Global socket connected:", socket.id);
    });

    socket.on("disconnect", (reason) => {
      connected = false;
      console.log("🔴 Global socket disconnected:", reason);
    });

    socket.on("connect_error", (err) => {
      console.error("❌ Socket error:", err.message);
    });
  }

  return socket;
};

// ❗ call ONLY on logout
export const disconnectSocket = () => {
  if (socket && connected) {
    socket.disconnect();
    socket = null;
    connected = false;
  }
};
