import mongoose from "mongoose";

const dailyGenreSchema = new mongoose.Schema({
  date: { type: String, unique: true },
  genre: String,
  description: String
});

export default mongoose.model("DailyGenre", dailyGenreSchema);
