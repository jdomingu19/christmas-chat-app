// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ server.js

// ?
import express from "express";
import { config } from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import connectToMongoDB from "./db/connectToMongoDB.js";

// ?
config();

// ?
const app = express();
const PORT = process.env.PORT || 5001;

// ?
app.use(express.json());
app.use("/api/auth", authRoutes);

// ?
app.listen(PORT, () => {
  connectToMongoDB();
  console.log(`Server Running on http://localhost:${PORT}`);
});
