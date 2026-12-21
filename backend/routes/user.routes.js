// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ user.routes.js

// ?
import express from "express";
import { getUsersForSidebar } from "../controllers/user.controller.js";
import protectRoute from "../middleware/protectRoute.js";

// ?
const router = express.Router();

// ?
router.get("/", protectRoute, getUsersForSidebar);

// ?
export default router;
