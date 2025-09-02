// src/socket.js
import { io } from "socket.io-client";

// Point this to your backend server (adjust PORT if different)
const SOCKET_URL = "http://localhost:3000";

const socket = io(SOCKET_URL, {
  transports: ["websocket"], // ensures real-time efficiency
  reconnection: true,        // auto reconnect
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
});

export default socket;
