// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Backend ~ auth.routes.js

// ?
import express from "express";
import { login, logout, signup } from "../controllers/auth.controller.js";

// ?
const router = express.Router();

// ?
router.post("/signup", signup);

// ?
router.post("/login", login);

// ?
router.post("/logout", logout);

// ?
export default router;
