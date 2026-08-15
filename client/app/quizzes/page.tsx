"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Brain, Trophy, RotateCcw } from "lucide-react";

function getUserQuizKey() {
  try {
    const token = localStorage.getItem("token");

    if (!token) return "quizCount_guest";

    const payload = JSON.parse(
      atob(token.split(".")[1])
    );

    const userId =
      payload.id ||
      payload._id ||
      "guest";

    return `quizCount_${userId}`;
  } catch {
    return "quizCount_guest";
  }
}

export default function QuizPage() {
  const [materials, setMaterials] = useState<any[]>([]);
  const [selected, setSelected] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [loading, setLoading] = useState(false);

  const [quiz, setQuiz] = useState<any>(null);
  const [current, setCurrent] = useState(0);
  const [selectedAnswer, setSelectedAnswer] =
    useState("");
  const [showResult, setShowResult] =
    useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] =
    useState(false);

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const token =
          localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/materials`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setMaterials(res.data);
      } catch (err) {
        console.error(
          "Failed to load materials",
          err
        );
      }
    };

    fetchMaterials();
  }, []);

  const generateQuiz = async () => {
    if (!selected) return;

    setLoading(true);

    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/quizzes/generate`,
        {
          materialId: selected,
          difficulty,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setQuiz(res.data);
      setCurrent(0);
      setSelectedAnswer("");
      setShowResult(false);
      setScore(0);
      setCompleted(false);
    } catch (err) {
      console.error(err);
      alert("Failed to generate quiz");
    } finally {
      setLoading(false);
    }
  };

  const currentQuestion =
    quiz?.questions?.[current];

  const isCorrectAnswer = (
    option: string,
    index: number
  ) => {
    if (!currentQuestion) return false;

    return (
      currentQuestion.correctAnswer ===
        option ||
      currentQuestion.correctAnswer ===
        String.fromCharCode(65 + index)
    );
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;

    const selectedIndex =
      currentQuestion.options.findIndex(
        (o: string) =>
          o === selectedAnswer
      );

    const correct =
      currentQuestion.correctAnswer ===
        selectedAnswer ||
      currentQuestion.correctAnswer ===
        String.fromCharCode(
          65 + selectedIndex
        );

    if (correct) {
      setScore((s) => s + 1);
    }

    setShowResult(true);
  };

  const handleNext = () => {
    if (
      current <
      quiz.questions.length - 1
    ) {
      setCurrent((c) => c + 1);
      setSelectedAnswer("");
      setShowResult(false);
    } else {
      setCompleted(true);

      const key = getUserQuizKey();

      const currentCount = Number(
        localStorage.getItem(key) || 0
      );

      localStorage.setItem(
        key,
        String(currentCount + 1)
      );
    }
  };

  const restartQuiz = async () => {
    if (!selected) {
      setCurrent(0);
      setSelectedAnswer("");
      setShowResult(false);
      setScore(0);
      setCompleted(false);
      return;
    }

    setLoading(true);

    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/quizzes/generate`,
        {
          materialId: selected,
          difficulty,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setQuiz(res.data);
      setCurrent(0);
      setSelectedAnswer("");
      setShowResult(false);
      setScore(0);
      setCompleted(false);
    } catch (err) {
      console.error(err);
      alert("Failed to generate new quiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <main className="min-h-screen p-6 bg-[#050816]">
        <div className="max-w-5xl mx-auto space-y-6">

          {/* Generator */}
          <div className="glass rounded-3xl p-8 space-y-6 border border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Brain className="text-cyan-400" />

              <h1 className="text-3xl font-bold text-white">
                Generate AI Quiz
              </h1>
            </div>

            <select
              value={selected}
              onChange={(e) =>
                setSelected(e.target.value)
              }
              className="w-full rounded-2xl p-4 bg-[#1f2437] text-white border border-white/10 outline-none focus:border-cyan-400"
            >
              <option value="">
                Select material
              </option>

              {materials.map((m) => (
                <option
                  key={m._id}
                  value={m._id}
                >
                  {m.title}
                </option>
              ))}
            </select>

            <div className="flex gap-3">
              {[
                "easy",
                "medium",
                "hard",
              ].map((d) => (
                <button
                  key={d}
                  onClick={() =>
                    setDifficulty(d)
                  }
                  className={`px-5 py-2 rounded-xl capitalize transition-all ${
                    difficulty === d
                      ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
                      : "bg-white/5 border border-white/10 text-white/70 hover:bg-white/10"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <button
              onClick={generateQuiz}
              disabled={!selected || loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold disabled:opacity-50"
            >
              {loading
                ? "Generating..."
                : "Generate Quiz"}
            </button>
          </div>

          {/* Quiz */}
          {quiz &&
            !completed &&
            currentQuestion && (
              <div className="glass rounded-3xl p-8 space-y-6 border border-white/10 bg-white/5 backdrop-blur-xl">

                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">
                    {quiz.title}
                  </h2>

                  <div className="text-white/60">
                    {current + 1} /{" "}
                    {quiz.questions.length}
                  </div>
                </div>

                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-500"
                    style={{
                      width: `${
                        ((current + 1) /
                          quiz.questions.length) *
                        100
                      }%`,
                    }}
                  />
                </div>

                <div className="text-xl font-semibold text-white">
                  {current + 1}.{" "}
                  {currentQuestion.question}
                </div>

                <div className="space-y-3">
                  {currentQuestion.options.map(
                    (
                      opt: string,
                      i: number
                    ) => {
                      const selectedOpt =
                        selectedAnswer === opt;

                      const correctOpt =
                        isCorrectAnswer(
                          opt,
                          i
                        );

                      return (
                        <button
                          key={i}
                          disabled={
                            showResult
                          }
                          onClick={() =>
                            setSelectedAnswer(
                              opt
                            )
                          }
                          className={`w-full text-left p-4 rounded-2xl border transition-all ${
                            !showResult
                              ? selectedOpt
                                ? "border-cyan-400 bg-cyan-400/10 text-white"
                                : "border-white/10 bg-white/5 text-white hover:bg-white/10"
                              : correctOpt
                              ? "border-green-400 bg-green-400/10 text-white"
                              : selectedOpt
                              ? "border-red-400 bg-red-400/10 text-white"
                              : "border-white/10 bg-white/5 text-white/70"
                          }`}
                        >
                          <span className="font-semibold mr-3">
                            {String.fromCharCode(
                              65 + i
                            )}
                            .
                          </span>

                          {opt}
                        </button>
                      );
                    }
                  )}
                </div>

                {!showResult ? (
                  <button
                    onClick={handleSubmit}
                    disabled={!selectedAnswer}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-medium disabled:opacity-50"
                  >
                    Submit Answer
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div
                      className={`font-semibold ${
                        isCorrectAnswer(
                          selectedAnswer,
                          currentQuestion.options.findIndex(
                            (o: string) =>
                              o ===
                              selectedAnswer
                          )
                        )
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {isCorrectAnswer(
                        selectedAnswer,
                        currentQuestion.options.findIndex(
                          (o: string) =>
                            o ===
                            selectedAnswer
                        )
                      )
                        ? "Correct!"
                        : `Wrong. Correct answer: ${currentQuestion.correctAnswer}`}
                    </div>

                    <div className="text-white/70 leading-relaxed">
                      {
                        currentQuestion.explanation
                      }
                    </div>

                    <button
                      onClick={
                        handleNext
                      }
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-medium"
                    >
                      {current <
                      quiz.questions.length -
                        1
                        ? "Next Question"
                        : "Finish Quiz"}
                    </button>
                  </div>
                )}

                <div className="text-center text-white/60">
                  Score: {score} /{" "}
                  {quiz.questions.length}
                </div>
              </div>
            )}

          {/* Result */}
          {quiz && completed && (
            <div className="glass rounded-3xl p-10 text-center space-y-6 border border-white/10 bg-white/5 backdrop-blur-xl">

              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center">
                <Trophy className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-3xl font-bold text-white">
                Quiz Completed!
              </h2>

              <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {score}/
                {quiz.questions.length}
              </div>

              <div className="text-white/70">
                You scored{" "}
                {Math.round(
                  (score /
                    quiz.questions.length) *
                    100
                )}
                %
              </div>

              <button
                onClick={restartQuiz}
                disabled={loading}
                className="mx-auto flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-medium disabled:opacity-50"
              >
                <RotateCcw className="w-4 h-4" />

                {loading
                  ? "Generating..."
                  : "Retake Quiz"}
              </button>
            </div>
          )}
        </div>
      </main>
    </ProtectedRoute>
  );
}