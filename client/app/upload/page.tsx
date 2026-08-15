"use client";

import { useState } from "react";
import axios from "axios";
import { Upload, FileText, Sparkles } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      // Get JWT token
      const token = localStorage.getItem("token");

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/materials/upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(res.data);
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <main className="min-h-screen p-6">
        <div className="max-w-5xl mx-auto space-y-6">
          <div>
            <h1 className="text-4xl font-bold">Upload Study Material</h1>
            <p className="text-white/60 mt-2">
              PDF, DOCX, TXT, or handwritten images
            </p>
          </div>

          {/* Upload Card */}
          <div className="glass rounded-3xl p-8">
            <label className="border-2 border-dashed border-white/20 rounded-3xl p-12 flex flex-col items-center justify-center text-center cursor-pointer hover:border-cyan-400/50 transition-all">
              <Upload className="w-14 h-14 text-cyan-400 mb-4" />

              <div className="text-xl font-semibold">
                Drag & drop your files
              </div>

              <div className="text-white/60 mt-2">
                Supports PDF, DOCX, TXT, PNG, JPG
              </div>

              <input
                type="file"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </label>

            {file && (
              <div className="mt-6 glass rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="text-cyan-400" />
                  <div>
                    <div className="font-medium">{file.name}</div>
                    <div className="text-sm text-white/60">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleUpload}
                  disabled={loading}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 font-medium disabled:opacity-50"
                >
                  {loading ? "Analyzing..." : "Upload & Analyze"}
                </button>
              </div>
            )}
          </div>

          {/* Results */}
          {result && (
            <div className="space-y-4">
              {/* Short Summary */}
              <div className="glass rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="text-cyan-400" />
                  <h2 className="text-2xl font-bold">AI Summary</h2>
                </div>

                <p className="text-white/80 leading-relaxed">
                  {result.shortSummary}
                </p>
              </div>

              {/* Detailed Summary */}
              <div className="glass rounded-3xl p-6">
                <h3 className="text-xl font-bold mb-4">Detailed Summary</h3>

                <p className="text-white/80 leading-relaxed whitespace-pre-wrap">
                  {result.detailedSummary}
                </p>
              </div>

              {/* Key Points */}
              <div className="glass rounded-3xl p-6">
                <h3 className="text-xl font-bold mb-4">Key Exam Points</h3>

                <ul className="space-y-3">
                  {result.keyPoints?.map((point: string, i: number) => (
                    <li key={i} className="flex gap-3">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 mt-2" />
                      <span className="text-white/80">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </main>
    </ProtectedRoute>
  );
}