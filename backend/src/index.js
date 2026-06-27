import express from "express";
import cors from "cors";
import moviesRouter from "./routes/movies.js";
import searchRouter from "./routes/search.js";
import aiRouter from "./routes/ai.js";
import authRouter from "./routes/auth.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use("/api/movies", moviesRouter);
app.use("/api/search", searchRouter);
app.use("/api/ai", aiRouter);
app.use("/api/auth", authRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "UzMovie API ishlayapti" });
});

app.listen(PORT, () => {
  console.log(`✅ Server http://localhost:${PORT} da ishlamoqda`);
});
