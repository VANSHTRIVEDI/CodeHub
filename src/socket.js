import { io } from "socket.io-client";

export const initSocket = () => {
  const socket = io(import.meta.env.VITE_BACKEND_URL, {
    forceNew: true,               // ✅ correct key
    reconnectionAttempts: Infinity, // ✅ correct key
    timeout: 10000,
    transports: ["websocket"],
  });

  return socket;
};
