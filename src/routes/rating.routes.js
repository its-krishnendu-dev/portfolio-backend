import express from "express";

import { createRating, getRatings } from "../controllers/rating.controller.js";

// Create router
const router = express.Router();

// Submit a new rating
router.post("/", createRating);

// Get ratings and statistics
router.get("/", getRatings);

export default router;
