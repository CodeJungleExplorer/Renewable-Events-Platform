import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: String,
  category: String,
  description: String,
  date: String,
  location: String,
  image: String,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

export default mongoose.model("Event", eventSchema);
