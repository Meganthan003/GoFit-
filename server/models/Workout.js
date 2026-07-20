const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, required: true },
  duration: { type: Number, required: true },
  calories: { type: Number, required: true },
  goal: { type: String, default: "General" },
  difficulty: { type: String, default: "Beginner" },
  sets: { type: String, default: "3" },
  reps: { type: String, default: "10" },
  rest: { type: String, default: "30s" },
  instructions: { type: String, default: "Keep a steady pace and focus on form." },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Workout", workoutSchema);
