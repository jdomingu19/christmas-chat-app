// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ user.routes.js

// Load the dependencies used by this module.
import express from "express";
import { getUsersForSidebar } from "../controllers/user.controller.js";
import protectRoute from "../middleware/protectRoute.js";

// Create the Express router.
const router = express.Router();

// Register the GET route for /.
router.get("/", protectRoute, getUsersForSidebar);

// Export router for use elsewhere.
export default router;
