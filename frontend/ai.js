/* ==============================
   AI API BRIDGE (Frontend → Backend)
============================== */

/* -------- DAILY CONTENT -------- */
async function getDailyContent() {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:4000/api/daily-content", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` })
      }
    });

    if (!res.ok) throw new Error("Failed to fetch daily content");
    return await res.json();

  } catch (err) {
    console.error("❌ Daily content error:", err);
    return null;
  }
}

/* -------- EXPLAIN TEXT -------- */
async function explainAI(text) {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:4000/api/explain", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` })
      },
      body: JSON.stringify({ text })
    });

    if (!res.ok) throw new Error("Explain failed");
    const data = await res.json();
    return data.content;

  } catch (err) {
    console.error("❌ Explain error:", err);
    return "⚠️ Unable to load explanation.";
  }
}
/* -------- TECH & MEDICINE -------- */
async function getTechMedicine() {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:4000/api/tech-medicine", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` })
      }
    });

    if (!res.ok) throw new Error("Failed to fetch tech medicine insight");
    return await res.json();

  } catch (err) {
    console.error("❌ Tech & Medicine error:", err);
    return null;
  }
}
/* -------- GENRE LEARNING -------- */
async function getGenreLearning() {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:4000/api/genre-learning", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` })
      }
    });

    if (!res.ok) throw new Error("Failed to fetch genre learning");
    return await res.json();

  } catch (err) {
    console.error("❌ Genre Learning error:", err);
    return null;
  }
}



/* -------- AUTO-INJECT DAILY WORD -------- */
document.addEventListener("DOMContentLoaded", async () => {

  /* ===== DAILY WORD & FACT ===== */
  const dailyWordEl = document.getElementById("daily-word");
  const dailyFactEl = document.getElementById("daily-fact");

  if (dailyWordEl && dailyFactEl) {
    const data = await getDailyContent();
    if (data) {
      dailyWordEl.innerHTML = `<strong>${data.word}</strong> — ${data.meaning}`;
      dailyFactEl.textContent = data.fact;
    }
  }

  /* ===== TECH & MEDICINE ===== */
  const techEl = document.getElementById("tech-medicine");

  if (techEl) {
    const insight = await getTechMedicine();
    if (insight) {
      techEl.textContent = insight.content;
    }
  }
  /* ===== GENRE LEARNING ===== */
const genreEl = document.getElementById("genre-learning");

if (genreEl) {
  const genreData = await getGenreLearning();
  if (genreData) {
    genreEl.textContent = `${genreData.genre} — ${genreData.description}`;
  }
}


});

