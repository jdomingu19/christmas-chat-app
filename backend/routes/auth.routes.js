// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ auth.routes.js

// Load the dependencies used by this module.
import express from "express";
import { login, logout, signup } from "../controllers/auth.controller.js";

// Create the Express router.
const router = express.Router();

// Register the POST route for /signup.
router.post("/signup", signup);

// Register the POST route for /login.
router.post("/login", login);

// Register the POST route for /logout.
router.post("/logout", logout);

// Export router for use elsewhere.
export default router;
