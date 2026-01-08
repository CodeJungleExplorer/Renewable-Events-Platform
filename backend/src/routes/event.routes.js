import express from "express";
import {
  createEvent,
  getAllEvents,
  getEventById
} from "../controllers/event.controller.js";
import protect from "../middlewares/auth.middleware.js";

const router = express.Router();

// public
router.get("/", getAllEvents);
router.get("/:id", getEventById);

// protected
router.post("/", protect, createEvent);

export default router;
