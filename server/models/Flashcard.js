const mongoose = require("mongoose");

const flashcardItemSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
    },

    answer: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      default: "medium",
    },

    favorite: {
      type: Boolean,
      default: false,
    },
  },
  {
    _id: false,
  }
);

const flashcardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    material: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Material",
      required: true,
    },

    flashcards: {
      type: [flashcardItemSchema],
      default: [],
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  }
);

module.exports = mongoose.model(
  "Flashcard",
  flashcardSchema
);