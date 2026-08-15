const Flashcard = require("../models/Flashcard");
const Material = require("../models/Material");
const { generateFlashcards } = require("../services/groqService");

exports.createFlashcards = async (req, res) => {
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

    const flashcardSet = await Flashcard.create({
      user: req.user.id,
      material: material._id,
      flashcards: result.flashcards || [],
    });

    res.json(flashcardSet);
  } catch (error) {
    console.error("FLASHCARD ERROR:", error);

    res.status(500).json({
      message: "Failed to generate flashcards",
    });
  }
};

exports.getFlashcards = async (req, res) => {
  try {
    const flashcards = await Flashcard.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!flashcards) {
      return res.status(404).json({
        message: "Flashcards not found",
      });
    }

    res.json(flashcards);
  } catch (error) {
    console.error("GET FLASHCARDS ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch flashcards",
    });
  }
};