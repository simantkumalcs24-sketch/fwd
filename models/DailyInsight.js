import mongoose from "mongoose";

const dailyInsightSchema = new mongoose.Schema({
  date: { type: String, unique: true },
  content: String
});

export default mongoose.model("DailyInsight", dailyInsightSchema);
