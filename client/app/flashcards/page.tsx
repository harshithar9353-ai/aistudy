"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  Layers3,
  RotateCcw,
  Trash2,
} from "lucide-react";

function getUserFlashcardKey() {
  try {
    const token =
      localStorage.getItem("token");

    if (!token)
      return "flashcardCount_guest";

    const payload = JSON.parse(
      atob(token.split(".")[1])
    );

    const userId =
      payload.id ||
      payload._id ||
      "guest";

    return `flashcardCount_${userId}`;
  } catch {
    return "flashcardCount_guest";
  }
}

export default function FlashcardsPage() {
  const [materials, setMaterials] =
    useState<any[]>([]);

  const [selected, setSelected] =
    useState("");

  const [cards, setCards] =
    useState<any[]>([]);

  const [current, setCurrent] =
    useState(0);

  const [flipped, setFlipped] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    fetchMaterials();
  }, []);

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
      console.error(err);
    }
  };

  const generateFlashcards = async () => {
    if (!selected) return;

    setLoading(true);

    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/flashcards/generate`,
        {
          materialId: selected,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const generatedCards =
        res.data.flashcards || [];

      setCards(generatedCards);
      setCurrent(0);
      setFlipped(false);

      const key =
        getUserFlashcardKey();

      const currentCount = Number(
        localStorage.getItem(key) || 0
      );

      localStorage.setItem(
        key,
        String(
          currentCount +
            generatedCards.length
        )
      );
    } catch (err: any) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Failed to generate flashcards"
      );
    } finally {
      setLoading(false);
    }
  };

  const nextCard = () => {
    if (
      current <
      cards.length - 1
    ) {
      setCurrent(current + 1);
      setFlipped(false);
    }
  };

  const prevCard = () => {
    if (current > 0) {
      setCurrent(current - 1);
      setFlipped(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#050816] text-white p-6">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Generator */}
        <div className="glass rounded-3xl p-8 border border-white/10">

          <div className="flex items-center gap-3 mb-6">
            <Layers3 className="text-cyan-400" />

            <h1 className="text-3xl font-bold">
              Generate Flashcards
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

          <button
            onClick={generateFlashcards}
            disabled={!selected || loading}
            className="mt-6 w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 font-semibold text-lg disabled:opacity-50"
          >
            {loading
              ? "Generating..."
              : "Generate Flashcards"}
          </button>
        </div>

        {/* Flashcards */}
        {cards.length > 0 && (
          <div className="glass rounded-3xl p-8 border border-white/10">

            <div className="flex items-center justify-between mb-6">
              <div className="text-white/70">
                Card {current + 1} of{" "}
                {cards.length}
              </div>

              <button
                onClick={() =>
                  setCards([])
                }
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div
              onClick={() =>
                setFlipped(!flipped)
              }
              className="min-h-[280px] rounded-3xl bg-[#1f2437] border border-white/10 p-8 flex items-center justify-center text-center cursor-pointer transition-all duration-300 hover:scale-[1.01]"
            >
              <div>
                <div className="text-sm text-white/50 mb-4">
                  {flipped
                    ? "Answer"
                    : "Question"}
                </div>

                <div className="text-2xl font-semibold">
                  {flipped
                    ? cards[current]?.answer
                    : cards[current]?.question}
                </div>

                <div className="text-white/40 text-sm mt-6">
                  Click to flip
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-6">

              <button
                onClick={prevCard}
                disabled={current === 0}
                className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10 disabled:opacity-40"
              >
                Previous
              </button>

              <button
                onClick={() =>
                  setFlipped(!flipped)
                }
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500"
              >
                <RotateCcw
                  className="inline mr-2"
                  size={18}
                />
                Flip
              </button>

              <button
                onClick={nextCard}
                disabled={
                  current ===
                  cards.length - 1
                }
                className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10 disabled:opacity-40"
              >
                Next
              </button>

            </div>
          </div>
        )}
      </div>
    </main>
  );
}