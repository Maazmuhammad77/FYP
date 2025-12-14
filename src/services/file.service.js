import fs from "fs";
import path from "path";

export const saveFile = (file) => {
  const uploadPath = path.join("uploads", file.originalname);
  fs.writeFileSync(uploadPath, file.buffer);
  return uploadPath;
};

export const extractText = async (fileBuffer) => {
  return fileBuffer.toString("utf-8");
};
