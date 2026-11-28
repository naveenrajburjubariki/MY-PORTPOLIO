import "dotenv/config";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import contactRouter from "./routes/contact.js";

const app = express();
const port = Number(process.env.PORT) || 5000;
const clientOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173,http://localhost:5174")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({ origin: clientOrigins }));
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.use("/api/contact", contactRouter);

app.use((error, _req, res, _next) => {
  console.error("API request failed:", error);
  res.status(500).json({ message: "The server could not process your request. Please try again later." });
});

async function start() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required. Copy server/.env.example to server/.env and configure MongoDB.");
  }

  await mongoose.connect(process.env.MONGODB_URI);
  app.listen(port, () => {
    console.log(`Portfolio API listening on http://localhost:${port}`);
  });
}

start().catch((error) => {
  console.error("Could not start the portfolio API:", error);
  process.exitCode = 1;
});
