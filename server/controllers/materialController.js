const fs = require("fs");
const path = require("path");
const pdf = require("pdf-parse");
const mammoth = require("mammoth");
const Tesseract = require("tesseract.js");
const pptxTextParser = require("pptx-text-parser");

const Material = require("../models/Material");
const { generateSummary } = require("../services/groqService");

// Extract text from uploaded files
async function extractText(filePath, mimetype) {
  // PDF
  if (mimetype === "application/pdf") {
    const data = await pdf(fs.readFileSync(filePath));
    return data.text || "";
  }

  // DOCX
  if (
    mimetype ===
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value || "";
  }

  // PPTX
  if (
    mimetype ===
      "application/vnd.openxmlformats-officedocument.presentationml.presentation" ||
    path.extname(filePath).toLowerCase() === ".pptx"
  ) {
    const text = await pptxTextParser(filePath, "text");
    return text || "";
  }

  // Images (OCR)
  if (mimetype.startsWith("image/")) {
    const result = await Tesseract.recognize(filePath, "eng");
    return result.data.text || "";
  }

  // TXT and fallback
  return fs.readFileSync(filePath, "utf8");
}

// Upload material
exports.uploadMaterial = async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Extract text
    const extractedText = await extractText(file.path, file.mimetype);

console.log("EXTRACTED TEXT LENGTH:", extractedText ? extractedText.length : 0);
console.log("EXTRACTED TEXT:", JSON.stringify(extractedText));

if (!extractedText || extractedText.trim().length === 0) {
  return res
    .status(400)
    .json({ message: "Could not extract text from file" });
}

    // Generate AI summary
    const ai = await generateSummary(extractedText);

    // Save material
    const material = await Material.create({
      user: req.user.id,
      title: path.parse(file.originalname).name,
      originalName: file.originalname,
      fileType: file.mimetype,
      extractedText,
      shortSummary: ai.shortSummary || "",
      detailedSummary: ai.detailedSummary || "",
      keyPoints: ai.keyPoints || [],
    });

    res.json(material);
  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// Get all materials
exports.getMaterials = async (req, res) => {
  try {
    const materials = await Material.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(materials);
  } catch (err) {
    console.error("GET MATERIALS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// Get single material by ID
exports.getMaterialById = async (req, res) => {
  try {
    const material = await Material.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!material) {
      return res.status(404).json({ message: "Material not found" });
    }

    res.json(material);
  } catch (err) {
    console.error("GET MATERIAL ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};