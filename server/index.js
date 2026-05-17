import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
import { z } from "zod";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// OpenAI client
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// TEST ROUTE (fixes "Cannot GET /")
app.get("/", (req, res) => {
  res.send("Server is running ✅");
});

// Schema validation
const schema = z.object({
  message: z.string(),
  layout: z.object({
    rootNodes: z.array(z.string()),
    nodes: z.record(z.any()),
  }),
});

// MAIN API
app.post("/api/chat", async (req, res) => {
  try {
    const { message, layout } = schema.parse(req.body);

    const prompt = `
You are a layout engine.
Update JSON based on user command.

User:
${message}

Layout:
${JSON.stringify(layout)}

Return ONLY valid JSON.
`;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a layout assistant." },
        { role: "user", content: prompt },
      ],
      temperature: 0.2,
    });

    const text = completion.choices[0].message.content;

    let updated;
    try {
      updated = JSON.parse(text);
    } catch {
      return res.status(400).json({
        error: "AI did not return valid JSON",
        raw: text,
      });
    }

    res.json({
      message: "updated",
      layout: updated,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});