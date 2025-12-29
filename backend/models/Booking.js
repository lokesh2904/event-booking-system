import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  userId: String,
  eventId: String,
  quantity: Number,
  bookingDate: { type: Date, default: Date.now }
});

export default mongoose.model("Booking", bookingSchema);
