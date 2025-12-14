import { getEmbeddingModel } from "./gemini.service.js";

export const createEmbedding = async (text) => {
  const model = getEmbeddingModel();
  const result = await model.embedContent(text);

  return result.embedding.values;
};
