import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:5001";

let socketInstance = null;

export function getSocket() {
  if (socketInstance) return socketInstance;

  const teacherId = localStorage.getItem("teacherId") || "";
  const user = JSON.parse(localStorage.getItem("user") || "null");

  socketInstance = io(SOCKET_URL, {
    transports: ["websocket"],
    autoConnect: true,
    forceNew: false,
    reconnection: true,
    reconnectionAttempts: 9999,
    reconnectionDelay: 1000,
    query: {
      role: user?.role || "admin",
      teacherId: teacherId || user?._id || "",
    },
  });

  return socketInstance;
}

export const socket = getSocket();