import express from "express";
import cors from "cors";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FAQ_PATH = path.join(__dirname, "data", "faqs.json");
const UNANSWERED_PATH = path.join(__dirname, "data", "unanswered.json");

const app = express();
app.use(cors());
app.use(express.json());

// Helper function to clean and tokenize text
function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")
    .split(/\s+/)
    .filter((word) => word.length > 1); // Keep greetings like hi/hey while still dropping one-letter noise
}

// Basic NLP Jaccard Similarity Calculator
function calculateSimilarity(userWords, patternWords) {
  const intersection = userWords.filter((word) => patternWords.includes(word));
  const union = Array.from(new Set([...userWords, ...patternWords]));
  return intersection.length / union.length;
}

// Find best FAQ match
async function findBestMatch(userQuery) {
  const data = await fs.readFile(FAQ_PATH, "utf-8");
  const faqs = JSON.parse(data);
  const userWords = tokenize(userQuery);

  let bestMatch = null;
  let highestScore = 0;

  for (const faq of faqs) {
    for (const pattern of faq.patterns) {
      const patternWords = tokenize(pattern);
      const score = calculateSimilarity(userWords, patternWords);

      if (score > highestScore) {
        highestScore = score;
        bestMatch = faq;
      }
    }
  }

  // Confidence threshold logic
  return highestScore > 0.25 ? bestMatch : null;
}

// Log unanswered queries for continuous improvement
async function logUnanswered(query) {
  try {
    let existing = [];
    try {
      const content = await fs.readFile(UNANSWERED_PATH, "utf-8");
      existing = JSON.parse(content);
    } catch {
      // File doesn't exist yet
    }

    if (!existing.some((item) => item.query === query)) {
      existing.push({ query, timestamp: new Date().toISOString() });
      await fs.writeFile(UNANSWERED_PATH, JSON.stringify(existing, null, 2));
    }
  } catch (err) {
    console.error("Error logging unanswered query:", err);
  }
}

// Chat API Endpoint
app.post("/api/chat", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Message is required" });

  try {
    const match = await findBestMatch(message);

    if (match) {
      const randomResponse =
        match.responses[Math.floor(Math.random() * match.responses.length)];
      return res.json({
        response: randomResponse,
        matched: true,
        intent: match.intent,
      });
    } else {
      await logUnanswered(message);
      return res.json({
        response:
          "I'm sorry, I couldn't find an exact answer to that in my knowledge base. I have forwarded this query to our support team to look into!",
        matched: false,
      });
    }
  } catch (error) {
    res.status(500).json({ error: "Internal server processing error" });
  }
});

// Feedback Endpoint
app.post("/api/feedback", (req, res) => {
  const { intent, type } = req.body;
  console.log(
    `[Feedback Logged] Intent: "${intent}" received a ${type ? "Thumbs Up" : "Thumbs Down"}`,
  );
  res.json({ success: true, message: "Feedback saved successfully." });
});

const PORT = 5001;
app.listen(PORT, () =>
  console.log(`🚀 Smart FAQ backend active on http://localhost:${PORT}`),
);
