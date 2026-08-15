const Groq = require("groq-sdk");

// Debug: check if key is loaded
console.log("GROQ KEY LOADED:", process.env.GROQ_API_KEY ? "YES" : "NO");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// ================= SUMMARY =================
exports.generateSummary = async (text) => {
  const prompt = `
Summarize the following study notes for a student.

You MUST return ONLY a valid JSON object.
Do not write any text outside the JSON object.

Use EXACTLY this JSON structure:

{
  "shortSummary": "A concise summary of the study material.",
  "detailedSummary": "A detailed explanation of the study material.",
  "keyPoints": [
    "Key point 1",
    "Key point 2",
    "Key point 3",
    "Key point 4",
    "Key point 5"
  ]
}

Rules:
- shortSummary must be a string.
- detailedSummary must be a string.
- keyPoints must be an array containing 5 to 8 strings.
- All JSON keys must use double quotes.
- Do not use Markdown outside JSON.
- Do not add comments.
- Return valid JSON only.

Study notes:
${text.slice(0, 12000)}
`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3,
    response_format: { type: "json_object" },
  });

  return JSON.parse(completion.choices[0].message.content);
};

// ================= QUIZ =================
exports.generateQuiz = async (text, difficulty = "medium") => {
  const prompt = `
Create 10 ${difficulty} multiple choice questions from these study notes.

Return JSON:
{
  "questions": [
    {
      "question": "",
      "options": ["A","B","C","D"],
      "correctAnswer": "",
      "explanation": ""
    }
  ]
}

Notes:
${text.slice(0, 12000)}
`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.4,
    response_format: { type: "json_object" },
  });

  return JSON.parse(completion.choices[0].message.content);
};

// ================= FLASHCARDS =================
exports.generateFlashcards = async (text) => {
  const prompt = `
Create 15 study flashcards from these notes.

Return JSON:
{
  "flashcards": [
    {
      "question": "",
      "answer": ""
    }
  ]
}

Notes:
${text.slice(0, 12000)}
`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3,
    response_format: { type: "json_object" },
  });

  return JSON.parse(completion.choices[0].message.content);
};