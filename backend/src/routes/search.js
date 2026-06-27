import express from "express";
import { moviesDB } from "./movies.js";

const router = express.Router();

router.get("/", (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length < 2) {
    return res.json([]);
  }

  const query = q.toLowerCase();
  const results = moviesDB.filter(m =>
    m.title.toLowerCase().includes(query) ||
    m.titleEn.toLowerCase().includes(query) ||
    m.director.toLowerCase().includes(query) ||
    m.genre.some(g => g.toLowerCase().includes(query)) ||
    m.cast.some(c => c.toLowerCase().includes(query))
  );

  res.json(results);
});

export default router;
