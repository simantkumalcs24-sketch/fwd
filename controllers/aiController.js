import DailyContent from "../models/DailyContent.js";
import DailyInsight from "../models/DailyInsight.js";
import DailyGenre from "../models/DailyGenre.js";


import OpenAI from "openai";

// 🔹 DAILY WORD
export const getDailyContent = async (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);

    // 1️⃣ Return if already exists
    let daily = await DailyContent.findOne({ date: today });
    if (daily) return res.json(daily);

    // 2️⃣ Get previously used words
    // 2️⃣ Get previously used words (normalized)
const usedDocs = await DailyContent.find({}, { word: 1, _id: 0 });
const usedWords = usedDocs.map(d => d.word.toLowerCase());

let parsed;

try {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: `
Give ONE advanced English word that is NOT in this list:
${usedWords.join(", ")}

Return STRICT JSON:
{
  "word": "",
  "meaning": "",
  "fact": ""
}
        `
      }
    ]
  });

  const raw = completion.choices[0].message.content;
  const clean = raw.replace(/```json|```/g, "").trim();
  parsed = JSON.parse(clean);

  // ✅ HARD NON-REPEAT CHECK
  if (usedWords.includes(parsed.word.toLowerCase())) {
    throw new Error("Repeated word detected");
  }

} catch (aiError) {
  console.error("⚠️ OpenAI failed or repeated word, using fallback");

  const fallback = [
    { word: "Serendipity", meaning: "Finding something good unexpectedly", fact: "Honey never spoils" },
    { word: "Eloquent", meaning: "Fluent and persuasive speaking", fact: "Octopuses have three hearts" },
    { word: "Resilient", meaning: "Able to recover quickly", fact: "Bananas are berries" }
  ];

  parsed = fallback.find(
    w => !usedWords.includes(w.word.toLowerCase())
  );

  if (!parsed) {
    return res.status(500).json({ error: "No new words available" });
  }
}


    // 4️⃣ Save once per day
    daily = await DailyContent.create({
      date: today,
      word: parsed.word,
      meaning: parsed.meaning,
      fact: parsed.fact
    });

    res.json(daily);

  } catch (err) {
    console.error("Daily content error:", err);
    res.status(500).json({ error: "Daily content failed" });
  }
};


// 🔹 EXPLAIN TEXT
export const explainText = async (req, res) => {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "No text provided" });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "user", content: `Explain simply:\n${text}` }
      ]
    });

    res.json({ content: completion.choices[0].message.content });

  } catch (err) {
    console.error("Explain error:", err);
    res.status(500).json({ error: "Explain failed" });
  }
};
// 🔹 TECH & MEDICINE (DAILY)
export const getTechMedicine = async (req, res) => {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    // 👉 today = YYYY-MM-DD
    const today = new Date().toISOString().slice(0, 10);

    // 👉 if insight exists for today, return it
    let insight = await DailyInsight.findOne({ date: today });
    if (insight) return res.json(insight);

    // 👉 else: generate new insight
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content:
            "Give one short Tech & Medicine insight for today in strict JSON with key: content."
        }
      ]
    });

    const raw = completion.choices[0].message.content;
    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    // 👉 save to DB
    insight = await DailyInsight.create({
      date: today,
      content: parsed.content
    });

    // 👉 return it
    res.json(insight);

  } catch (err) {
    console.error("Tech & Medicine error:", err);
    res.status(500).json({ error: "Tech & Medicine failed" });
  }
};
// 🔹 GENRE LEARNING (DAILY)
export const getGenreLearning = async (req, res) => {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const today = new Date().toISOString().slice(0, 10);

    let genreData = await DailyGenre.findOne({ date: today });
    if (genreData) return res.json(genreData);

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content:
            "Suggest one learning genre for today in strict JSON with keys: genre, description."
        }
      ]
    });

    const raw = completion.choices[0].message.content;
    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    genreData = await DailyGenre.create({
      date: today,
      genre: parsed.genre,
      description: parsed.description
    });

    res.json(genreData);

  } catch (err) {
    console.error("Genre Learning error:", err);
    res.status(500).json({ error: "Genre Learning failed" });
  }
};

