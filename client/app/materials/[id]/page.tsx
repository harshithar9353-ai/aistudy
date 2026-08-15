"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/dashboard/Sidebar";
import { FileText, ListChecks, Sparkles } from "lucide-react";

export default function MaterialDetailsPage() {
  const params = useParams();
  const [material, setMaterial] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMaterial();
  }, []);

  const fetchMaterial = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/materials/${params.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMaterial(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center bg-[#050816] text-white">
          Loading summary...
        </div>
      </ProtectedRoute>
    );
  }

  if (!material) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center bg-[#050816] text-white">
          Material not found.
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-[#050816] text-white">
        <Sidebar />

        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          {/* Title Card */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-3">
              <FileText className="text-cyan-400 w-7 h-7" />
              <h1 className="text-3xl font-bold">{material.title}</h1>
            </div>

            <p className="text-white/60">
              Uploaded on {new Date(material.createdAt).toLocaleString()}
            </p>
          </div>

          {/* Short Summary */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-purple-400" />
              <h2 className="text-2xl font-bold">Short Summary</h2>
            </div>

            <p className="text-white/90 leading-relaxed text-lg">
              {material.shortSummary || "No short summary available."}
            </p>
          </div>

          {/* Key Points */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <ListChecks className="text-cyan-400" />
              <h2 className="text-2xl font-bold">Key Points</h2>
            </div>

            {material.keyPoints?.length ? (
              <ul className="space-y-3">
                {material.keyPoints.map((point: string, index: number) => (
                  <li
                    key={index}
                    className="bg-white/5 rounded-2xl p-4 border border-white/10"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-white/60">No key points available.</p>
            )}
          </div>

          {/* Detailed Summary */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="text-pink-400" />
              <h2 className="text-2xl font-bold">Detailed Summary</h2>
            </div>

            <div className="text-white/90 leading-8 whitespace-pre-wrap text-lg">
              {material.detailedSummary || "No detailed summary available."}
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}