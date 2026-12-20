// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ server.js

// ?
import express from "express";
import { config } from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";
import connectToMongoDB from "./db/connectToMongoDB.js";
import cookieParser from "cookie-parser";

// ?
config();

// ?
const app = express();
const PORT = process.env.PORT || 5001;

// ?
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

// ?
app.listen(PORT, () => {
  connectToMongoDB();
  console.log(`Server Running on http://localhost:${PORT}`);
});
