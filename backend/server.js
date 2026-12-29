// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ server.js

// Load the dependencies used by this module.
import path from "path";
import express from "express";
import { config } from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";
import userRoutes from "./routes/user.routes.js";
import connectToMongoDB from "./db/connectToMongoDB.js";
import cookieParser from "cookie-parser";
import { app, server } from "./socket/socket.js";

// Load environment variables.
config();

// Define PORT.
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

// Register application middleware.
app.use(express.json());
app.use(cookieParser());

// Register application middleware.
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);

// Register application middleware.
app.use(express.static(path.join(__dirname, "/frontend/dist")));

// Serve the client application.
app.get("/{*splat}", (_, res) => {
  res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
});

// Start the server and connect to MongoDB.
server.listen(PORT, () => {
  connectToMongoDB();
  console.log(`Server Running on http://localhost:${PORT}`);
});
