import { saveFile, extractText } from "../services/file.service.js";
import { createEmbedding } from "../services/embedding.service.js";
import { addVector } from "../services/vector.service.js";
import { splitText } from "../utils/textSplitter.js";

export const ingestFile = async (req, res) => {
  try {
    const file = req.file;

    const filePath = saveFile(file);
    const text = await extractText(file.buffer);
    const chunks = splitText(text);

    for (const chunk of chunks) {
      const embedding = await createEmbedding(chunk);
      addVector({
        embedding,
        metadata: { text: chunk, filePath }
      });
    }

    res.json({ message: "File ingested successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
