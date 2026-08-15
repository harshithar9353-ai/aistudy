const express = require("express");

const router = express.Router();

const quiz = require("../controllers/quizController");
const auth = require("../middleware/auth");

router.post(
  "/generate",
  auth,
  quiz.createQuiz
);

router.get(
  "/:id",
  auth,
  quiz.getQuiz
);

module.exports = router;