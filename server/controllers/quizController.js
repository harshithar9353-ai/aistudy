const Material = require("../models/Material");
const Quiz = require("../models/Quiz");
const { generateQuiz } = require("../services/groqService");

exports.createQuiz = async (req, res) => {
  try {
    const { materialId, difficulty } = req.body;

    const material = await Material.findOne({
      _id: materialId,
      user: req.user.id,
    });

    if (!material) {
      return res.status(404).json({
        message: "Material not found",
      });
    }

    const ai = await generateQuiz(
      material.extractedText,
      difficulty
    );

    const quiz = await Quiz.create({
      user: req.user.id,
      material: materialId,
      title: `${material.title} Quiz`,
      difficulty,
      questions: ai.questions || [],
    });

    res.json(quiz);
  } catch (err) {
    console.error("QUIZ ERROR:", err);

    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    res.json(quiz);
  } catch (err) {
    console.error("GET QUIZ ERROR:", err);

    res.status(500).json({
      message: err.message,
    });
  }
};