"use client";

export default function Readiness() {
  return (
    <div className="glass rounded-3xl p-6 flex flex-col items-center justify-center">
      <h3 className="text-xl font-bold mb-6">Exam Readiness</h3>

      <div className="relative w-40 h-40">
        <svg className="w-40 h-40 -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="64"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="12"
            fill="none"
          />
          <circle
            cx="80"
            cy="80"
            r="64"
            stroke="url(#g)"
            strokeWidth="12"
            fill="none"
            strokeDasharray="402"
            strokeDashoffset="52"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="g">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-bold">87%</div>
          <div className="text-sm text-white/60">Ready</div>
        </div>
      </div>

      <div className="mt-6 text-center text-white/60 text-sm">
        Based on quizzes, summaries, and revision activity
      </div>
    </div>
  );
}