import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const getEmbeddingModel = () => {
  return genAI.getGenerativeModel({ model: "text-embedding-004" });
};

export const getChatModel = () => {
  return genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
};
