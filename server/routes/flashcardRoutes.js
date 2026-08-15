const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const Material = require("../models/Material");
const { generateFlashcards } = require("../services/groqService");

router.post("/generate", auth, async (req, res) => {
  try {
    const { materialId } = req.body;

    const material = await Material.findOne({
      _id: materialId,
      user: req.user.id,
    });

    if (!material) {
      return res.status(404).json({
        message: "Material not found",
      });
    }

    const result = await generateFlashcards(
      material.extractedText
    );

    res.json({
      flashcards: result.flashcards || [],
    });
  } catch (err) {
    console.error("FLASHCARD ERROR:", err);

    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;