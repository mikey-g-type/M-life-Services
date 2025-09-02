// src/App.js
import React, { useEffect, useState } from "react";
import socket from "./socket";

function App() {
  const [status, setStatus] = useState("Disconnected");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    // When connected
    socket.on("connect", () => {
      setStatus("Connected to server ✅");
    });

    // When disconnected
    socket.on("disconnect", () => {
      setStatus("Disconnected ❌");
    });

    // Listen for server messages
    socket.on("server_message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Cleanup listeners on unmount
    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("server_message");
    };
  }, []);

  const sendMessage = () => {
    if (input.trim() !== "") {
      socket.emit("client_message", input);
      setInput("");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-purple-200 via-blue-100 to-cream-200 p-6">
      <h1 className="text-2xl font-bold text-purple-800">M-Life Real-Time</h1>
      <p className="mb-4">{status}</p>

      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-4">
        <div className="h-64 overflow-y-auto border p-2 rounded">
          {messages.map((msg, idx) => (
            <p key={idx} className="text-gray-700">
              {msg}
            </p>
          ))}
        </div>

        <div className="flex mt-4">
          <input
            className="flex-1 border rounded-l-xl p-2"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
          />
          <button
            onClick={sendMessage}
            className="bg-purple-600 text-white px-4 rounded-r-xl hover:bg-purple-700"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
