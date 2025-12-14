import express from "express";
import multer from "multer";
import { ingestFile } from "../controllers/ingest.controller.js";

const router = express.Router();
const upload = multer();

router.post("/upload", upload.single("file"), ingestFile);

export default router;
