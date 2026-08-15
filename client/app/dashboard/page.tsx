"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import Header from "@/components/dashboard/Header";
import Sidebar from "@/components/dashboard/Sidebar";
import {
  FileText,
  Brain,
  Layers3,
  TrendingUp,
  Trash2,
} from "lucide-react";

function getUserStorageKey(type: string) {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      return `${type}_guest`;
    }

    const payload = JSON.parse(
      atob(token.split(".")[1])
    );

    const userId = payload.id || payload._id || "guest";

    return `${type}_${userId}`;
  } catch {
    return `${type}_guest`;
  }
}

export default function DashboardPage() {
  const [materials, setMaterials] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [quizzes, setQuizzes] = useState(0);
  const [flashcards, setFlashcards] = useState(0);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) return;

      const materialRes = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/materials`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMaterials(materialRes.data);

      const quizKey = getUserStorageKey("quizCount");
      const flashcardKey = getUserStorageKey("flashcardCount");

      setQuizzes(
        Number(localStorage.getItem(quizKey) || 0)
      );

      setFlashcards(
        Number(localStorage.getItem(flashcardKey) || 0)
      );
    } catch (err) {
      console.error("Dashboard error:", err);
    }
  };

  const deleteMaterial = async (id: string) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/materials/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMaterials((prev) =>
        prev.filter((m) => m._id !== id)
      );
    } catch (err) {
      console.error(err);
      alert("Failed to delete note");
    }
  };

  const examReadiness = Math.min(
    100,
    materials.length * 10 +
      quizzes * 5 +
      flashcards * 2
  );

  const filteredMaterials = materials.filter((m) =>
    `${m.title} ${m.shortSummary || ""} ${
      m.detailedSummary || ""
    }`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-[#050816] text-white">
        <Sidebar />

        <main className="flex-1 p-6 space-y-6">
          <Header
            search={search}
            setSearch={setSearch}
          />

          {/* Analytics Cards */}
          <div className="grid md:grid-cols-4 gap-4">
            {/* Notes */}
            <div className="glass rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <FileText className="text-cyan-400" />

                <span className="text-white/60 text-sm">
                  Notes
                </span>
              </div>

              <div className="text-3xl font-bold mt-4">
                {materials.length}
              </div>

              <div className="text-white/60 text-sm mt-1">
                Uploaded materials
              </div>
            </div>

            {/* Quizzes */}
            <div className="glass rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <Brain className="text-purple-400" />

                <span className="text-white/60 text-sm">
                  Quizzes
                </span>
              </div>

              <div className="text-3xl font-bold mt-4">
                {quizzes}
              </div>

              <div className="text-white/60 text-sm mt-1">
                Completed quizzes
              </div>
            </div>

            {/* Flashcards */}
            <div className="glass rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <Layers3 className="text-pink-400" />

                <span className="text-white/60 text-sm">
                  Cards
                </span>
              </div>

              <div className="text-3xl font-bold mt-4">
                {flashcards}
              </div>

              <div className="text-white/60 text-sm mt-1">
                Generated flashcards
              </div>
            </div>

            {/* Exam Readiness */}
            <div className="glass rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <TrendingUp className="text-green-400" />

                <span className="text-white/60 text-sm">
                  Ready
                </span>
              </div>

              <div className="text-3xl font-bold mt-4">
                {examReadiness}%
              </div>

              <div className="text-white/60 text-sm mt-1">
                Exam readiness
              </div>
            </div>
          </div>

          {/* Recent Uploads */}
          <div className="glass rounded-3xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">
                  Recent Uploads
                </h2>

                {search && (
                  <p className="text-white/60 text-sm mt-1">
                    Showing {filteredMaterials.length} result(s)
                    for "{search}"
                  </p>
                )}
              </div>

              <button
                onClick={fetchDashboard}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
              >
                Refresh
              </button>
            </div>

            {filteredMaterials.length === 0 ? (
              <div className="text-white/60">
                {search
                  ? "No matching study materials found."
                  : "No study materials uploaded yet."}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredMaterials.map((m) => (
                  <div
                    key={m._id}
                    className="glass rounded-2xl p-4 border border-white/10 hover:border-cyan-400/40 transition"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <Link
                        href={`/materials/${m._id}`}
                        className="flex items-center gap-3 flex-1"
                      >
                        <FileText className="text-cyan-400" />

                        <div>
                          <div className="font-medium text-lg">
                            {m.title}
                          </div>

                          <div className="text-sm text-white/60">
                            {new Date(
                              m.createdAt
                            ).toLocaleDateString()}
                          </div>

                          <div className="text-sm text-white/70 mt-2 line-clamp-2">
                            {m.shortSummary ||
                              "No summary available"}
                          </div>
                        </div>
                      </Link>

                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-sm">
                          Uploaded
                        </span>

                        <button
                          onClick={() =>
                            deleteMaterial(m._id)
                          }
                          className="p-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}