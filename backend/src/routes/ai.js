import express from "express";
import { moviesDB } from "./movies.js";

const router = express.Router();

const systemPrompt = `Sen UzMovie saytining AI yordamchisisisan. Foydalanuvchilarga o'zbek va xorijiy filmlar haqida maslahat berasan.
Mavjud filmlar ro'yxati:
${moviesDB.map(m => `- ID:${m.id} "${m.title}" (${m.year}) - ${m.genre.join(", ")} - Reyting: ${m.rating}`).join("\n")}

Qoidalar:
1. O'zbek tilida javob ber
2. Tavsiyalar berganingda film ID larini [ID:X] formatida ko'rsat
3. Qisqa va foydali bo'l
4. Kayfiyat yoki janr bo'yicha eng mos 2-4 filmni tavsiya qil`;

// Kalit so'zlar asosida oddiy mahalliy tavsiya tizimi (API kalit bo'lmasa ham ishlaydi)
const KEYWORD_MAP = [
  { words: ["drama", "hayot", "hayotiy", "kuyov", "sevgi", "romantik", "ko'z yosh", "yig'la"], genres: ["Drama", "Romantik"] },
  { words: ["kulgili", "komediya", "kulgi", "hazil"], genres: ["Komediya", "Oilaviy"] },
  { words: ["aksiyon", "jang", "urush", "kurash", "qiziqarli", "qo'rqinchli", "triller"], genres: ["Aksiyon", "Triller", "Jangari"] },
  { words: ["sarguzasht", "fantastika", "kosmik", "kosmos"], genres: ["Sarguzasht", "Fantastika"] },
  { words: ["o'zbek", "milliy", "tarixiy"], genres: ["Tarixiy"] },
  { words: ["jinoyat", "detektiv", "sirli", "qotillik"], genres: ["Jinoyat", "Sirli"] },
  { words: ["bola", "oila", "oilaviy", "bolalar"], genres: ["Oilaviy"] },
];

function localRecommend(message) {
  const text = (message || "").toLowerCase();
  let matchedGenres = [];

  for (const entry of KEYWORD_MAP) {
    if (entry.words.some(w => text.includes(w))) {
      matchedGenres.push(...entry.genres);
    }
  }

  let pool = moviesDB;
  if (matchedGenres.length > 0) {
    pool = moviesDB.filter(m => m.genre.some(g => matchedGenres.includes(g)));
  }
  if (pool.length === 0) pool = moviesDB;

  const suggestions = [...pool].sort((a, b) => b.rating - a.rating).slice(0, 3);

  const intro = matchedGenres.length > 0
    ? `Tushundim! Sizga shu kayfiyatga mos quyidagi filmlarni tavsiya qilaman:`
    : `Mana sizga yoqishi mumkin bo'lgan eng yuqori baholangan filmlar:`;

  return { message: intro, suggestedMovies: suggestions };
}

async function callClaude(apiKey, body) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify(body)
  });
  return response.json();
}

// POST /api/ai/recommend
router.post("/recommend", async (req, res) => {
  const { mood, genre, message, history = [] } = req.body;
  const userText = message || `Menga ${mood || genre || "qiziqarli"} film tavsiya qil`;
  const apiKey = process.env.ANTHROPIC_API_KEY;

  // API kalit yo'q bo'lsa — darhol mahalliy tavsiya bilan javob ber
  if (!apiKey) {
    return res.json(localRecommend(userText));
  }

  try {
    const messages = [
      ...history.filter(h => h.role === "user" || h.role === "assistant"),
      { role: "user", content: userText }
    ];

    const data = await callClaude(apiKey, {
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: systemPrompt,
      messages
    });

    if (data.error) {
      console.error("Anthropic API xatosi:", data.error);
      return res.json(localRecommend(userText));
    }

    const text = data.content?.map(c => c.text || "").join("") || "";
    if (!text) return res.json(localRecommend(userText));

    const mentionedIds = [...text.matchAll(/\[ID:(\d+)\]/g)].map(m => parseInt(m[1]));
    let suggestedMovies = moviesDB.filter(m => mentionedIds.includes(m.id));

    const cleanText = text.replace(/\[ID:\d+\]/g, "").trim();

    if (suggestedMovies.length === 0) {
      const fallback = localRecommend(userText);
      suggestedMovies = fallback.suggestedMovies;
    }

    res.json({ message: cleanText, suggestedMovies });
  } catch (err) {
    console.error("Server xatosi:", err);
    res.json(localRecommend(userText));
  }
});

// POST /api/ai/describe
router.post("/describe", async (req, res) => {
  const { movieId } = req.body;
  const movie = moviesDB.find(m => m.id === movieId);
  if (!movie) return res.status(404).json({ error: "Film topilmadi" });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.json({ description: movie.description });
  }

  try {
    const data = await callClaude(apiKey, {
      model: "claude-sonnet-4-6",
      max_tokens: 500,
      messages: [{
        role: "user",
        content: `"${movie.title}" (${movie.year}) filmi haqida 3-4 jumlali qiziqarli o'zbek tilidagi tavsif yoz. Film janri: ${movie.genre.join(", ")}. Rejissyor: ${movie.director}.`
      }]
    });

    if (data.error) {
      return res.json({ description: movie.description });
    }

    const description = data.content?.map(c => c.text || "").join("") || movie.description;
    res.json({ description });
  } catch {
    res.json({ description: movie.description });
  }
});

export default router;
