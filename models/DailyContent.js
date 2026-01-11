import mongoose from "mongoose";

const DailyContentSchema = new mongoose.Schema(
  {
    date: {
      type: String,
      required: true,
      unique: true // ensures only one document per day
    },
    word: {
      type: String,
      required: true
    },
    meaning: {
      type: String,
      required: true
    },
    fact: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

// 🔒 PREVENT WORD REPEATS (GLOBAL)
DailyContentSchema.index({ word: 1 }, { unique: true });

export default mongoose.model("DailyContent", DailyContentSchema);
