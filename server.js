import "dotenv/config";
import express from "express";
import { MongoClient } from "mongodb";
import OpenAI from "openai";

const app = express();
app.use(express.json());

const mongo = new MongoClient(process.env.MONGODB_URI);
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

await mongo.connect();
const collection = mongo.db("mydb").collection("documents");

app.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question?.trim()) {
      return res.status(400).json({ error: "Provide a question." });
    }

    // 1. Convert the user's question into a vector embedding
    const embeddingResponse = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: question,
    });
    const queryVector = embeddingResponse.data[0].embedding;

    // 2. Find the top 3 closest chunks using vector search
    const matches = await collection
      .aggregate([
        {
          $vectorSearch: {
            index: "vector_index",
            path: "embedding",
            queryVector,
            numCandidates: 50,
            limit: 3,
          },
        },
        {
          $project: {
            _id: 0,
            text: 1,
            score: { $meta: "vectorSearchScore" },
          },
        },
      ])
      .toArray();

    // 3. Combine retrieved text into context for the LLM
    const context = matches.map((doc) => doc.text).join("\n\n---\n\n");

    // 4. Ask the LLM to answer using the retrieved context
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Answer the user's question using only the provided context. If the answer is not in the context, say you do not know.",
        },
        {
          role: "user",
          content: `Context:\n${context}\n\nQuestion: ${question}`,
        },
      ],
    });

    res.json({
      answer: completion.choices[0].message.content,
      sources: matches,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to answer question." });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
