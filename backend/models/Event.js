import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: String,
  price: Number,
  totalSeats: Number,
  availableSeats: Number
});

export default mongoose.model("Event", eventSchema);
