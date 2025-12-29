import express from "express";
import Event from "../models/Event.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

router.post("/", verifyToken, async (req, res) => {
  const event = new Event(req.body);
  await event.save();
  res.json("Event created");
});

export default router;
