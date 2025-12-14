import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  text: { type: String, required: true },
  status: { type: String, enum: ["Pending", "Done"], default: "Pending" },
  order: { type: Number, default: 0 },
});

export default mongoose.model("Task", taskSchema);
