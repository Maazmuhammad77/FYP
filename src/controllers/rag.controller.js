import { createEmbedding } from "../services/embedding.service.js";
import { searchVectors } from "../services/vector.service.js";
import { getChatModel } from "../services/gemini.service.js";

export const askQuestion = async (req, res) => {
  try {
    const { query } = req.body;

    const queryEmbedding = await createEmbedding(query);
    const results = searchVectors(queryEmbedding);

    const context = results.map(r => r.metadata.text).join("\n");

    const model = getChatModel();
    const prompt = `
Use the following context to answer the question.

Context:
${context}

Question:
${query}
`;

    const result = await model.generateContent(prompt);
    const answer = result.response.text();

    res.json({ answer });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
