import express from "express";
import ingestRoutes from "./routes/ingest.routes.js";
import ragRoutes from "./routes/rag.routes.js";

const app = express();
app.use(express.json());

app.use("/api/ingest", ingestRoutes);
app.use("/api/rag", ragRoutes);

export default app;
