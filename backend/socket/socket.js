// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ socket.js

// Load the dependencies used by this module.
import { Server } from "socket.io";
import http from "http";
import express from "express";

// Define app.
const app = express();

// Define server.
const server = http.createServer(app);

// Define io.
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST"],
  },
});

// Handle Socket.IO connections and online-user updates.
io.on("connection", (socket) => {
  console.log("[Socket.IO] User connected", socket.id);

  const userID = socket.handshake.query.userID;

  if (userID != "undefined") userSocketMap[userID] = socket.id;

  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    console.log("[Socket.IO] User disconnected", socket.id);
    delete userSocketMap[userID];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

/**
 * Get the socket identifier for a receiver.
 * @param {string} receiverID The receiver's user identifier.
 * @returns {string|undefined} The receiver's socket identifier.
 */
export const getReceiverSocketID = (receiverID) => {
  return userSocketMap[receiverID];
};

// Define userSocketMap.
const userSocketMap = {}; // ~ { userID: socketID }

// Export the shared Socket.IO instances.
export { app, io, server };
