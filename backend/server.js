// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ server.js

// ?
import express from "express";
import { config } from "dotenv";
import authRoutes from "./routes/auth.routes.js";

// ?
config();

// ?
const app = express();

// ?
const PORT = process.env.PORT || 5001;

// ?
app.get("/", (req, res) => {
  res.send("Let it lead you home in time... ~ ⌂");
});

// ?
app.use("/api/auth", authRoutes);

// ?
app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
});
