
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const PORT = process.env.PORT || 3001;
const API_KEY = process.env.AI_API_KEY;
const AI_BASE_URL =
  process.env.AI_BASE_URL || "https://api.openai.com/v1";
const AI_MODEL = process.env.AI_MODEL || "gpt-4o-mini";

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    assistant: "Namutosi Joy Metrine"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(503).json({
        error: "AI service is not configured yet."
      });
    }

    const messages = req.body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "A conversation is required."
      });
    }

    const safeMessages = messages
      .filter(
        (message) =>
          ["user", "assistant"].includes(message.role) &&
          typeof message.content === "string"
      )
      .slice(-20)
      .map((message) => ({
        role: message.role,
        content: message.content.slice(0, 8000)
      }));

    const response = await fetch(
      `${AI_BASE_URL.replace(/\/+$/, "")}/chat/completions`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
          model: AI_MODEL,
          messages: [
            {
              role: "system",
              content:
                "You are Namutosi Joy Metrine, a helpful, intelligent personal AI assistant. Be friendly, clear, accurate and respectful."
            },
            ...safeMessages
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("AI provider error:", response.status);

      return res.status(502).json({
        error: "The AI provider could not complete the request."
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      return res.status(502).json({
        error: "The AI provider returned an empty response."
      });
    }

    res.json({ reply });
  } catch (error) {
    console.error("Chat error:", error.message);

    res.status(500).json({
      error: "An internal server error occurred."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Namutosi server running on port ${PORT}`);
});
