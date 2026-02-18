import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import cors from "cors";
import { buildFilename } from "./processors/filename.js";

const app = express();
const PORT = 8000;

const TEMP_DIR = "temp";
const UPLOAD_DIR = "uploads";

// =====================
// Ensure folders exist
// =====================
[TEMP_DIR, UPLOAD_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

app.use(cors());
app.use(express.json());

// =====================
// Multer config
// =====================
const upload = multer({ dest: TEMP_DIR });

// =====================
// Health check
// =====================
app.get("/ping", (_, res) => {
  res.json({ status: "ok" });
});

// =====================
// Upload endpoint
// =====================
app.post("/chat/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const tempPath = req.file.path;

    // 🔹 MOCK / LLM OUTPUT (replace with real extractor)
    const extractedData = req.body?.metadata
      ? JSON.parse(req.body.metadata)
      : {
          company: "HDFC",
          policy_type: "HEALTH",
          subtype: "FAMILY",
          version: "1",
          year: "2024",
          document_type: "POLICY"
        };

    let finalFilename;

    try {
      finalFilename = buildFilename(extractedData);
    } catch (err) {
      console.error("Filename build failed:", err.message);
      finalFilename = `UNKNOWN_UNCLASSIFIED_v1_${Date.now()}.pdf`;
    }

    const finalPath = path.join(UPLOAD_DIR, finalFilename);

    fs.renameSync(tempPath, finalPath);

    return res.json({
      success: true,
      filename: finalFilename
    });

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
});

// =====================
// Download endpoint
// =====================
app.get("/chat/download/:filename", (req, res) => {
  const filePath = path.join(UPLOAD_DIR, req.params.filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: "File not found" });
  }

  res.download(filePath);
});

// =====================
// Start server
// =====================
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
