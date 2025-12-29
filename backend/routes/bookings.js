import express from "express";
import Booking from "../models/Booking.js";
import Event from "../models/Event.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:eventId", verifyToken, async (req, res) => {
  const event = await Event.findById(req.params.eventId);

  if (event.availableSeats < req.body.quantity)
    return res.status(400).json("No seats");

  event.availableSeats -= req.body.quantity;
  await event.save();

  const booking = new Booking({
    userId: req.user.id,
    eventId: event._id,
    quantity: req.body.quantity
  });

  await booking.save();
  res.json("Booking successful");
});

export default router;
