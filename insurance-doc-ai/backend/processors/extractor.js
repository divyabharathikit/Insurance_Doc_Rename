import fs from "fs";
import { createRequire } from "module";
import { execSync } from "child_process";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

export async function extractText(filePath) {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);

  if (data.text && data.text.trim().length > 20) {
    return data.text;
  }

  // OCR fallback
  console.log("No text layer found. Using OCR...");

  const base = filePath.replace(/\.pdf$/i, "");
  execSync(`tesseract "${filePath}" "${base}" -l eng`, {
    stdio: "ignore"
  });

  const txtFile = `${base}.txt`;
  if (!fs.existsSync(txtFile)) {
    throw new Error("OCR failed");
  }

  const ocrText = fs.readFileSync(txtFile, "utf8");
  return ocrText || "";
}
