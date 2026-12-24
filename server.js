import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: [
      "https://id6419429-cloud.github.io",
      "https://9429-cloud.github.io",
      "http://localhost:3000"
    ]
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, message: "AI HUB backend is running" });
});

app.post("/api/chat", async (req, res) => {
  try {
    const prompt = (req.body?.prompt || "").trim();
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const apiKey = process.env.AI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "Missing AI_API_KEY on server" });
    }

    return res.json({
      reply: `Backend connected! Tumne pucha: "${prompt}"`
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
