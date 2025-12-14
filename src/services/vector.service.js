let vectors = [];

export const addVector = ({ embedding, metadata }) => {
  vectors.push({ embedding, metadata });
};

const cosineSimilarity = (a, b) => {
  const dot = a.reduce((sum, v, i) => sum + v * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, v) => sum + v * v, 0));
  const magB = Math.sqrt(b.reduce((sum, v) => sum + v * v, 0));
  return dot / (magA * magB);
};

export const searchVectors = (queryEmbedding, topK = 3) => {
  return vectors
    .map(v => ({
      score: cosineSimilarity(queryEmbedding, v.embedding),
      metadata: v.metadata
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
};
