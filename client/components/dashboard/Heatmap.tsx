"use client";

export default function Heatmap() {
  const cells = Array.from({ length: 35 });

  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">Study Heatmap</h3>
          <p className="text-white/60 text-sm">Last 5 weeks</p>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {cells.map((_, i) => {
          const level = i % 5;

          return (
            <div
              key={i}
              className={`aspect-square rounded-lg ${
                level === 0
                  ? "bg-white/5"
                  : level === 1
                  ? "bg-cyan-500/20"
                  : level === 2
                  ? "bg-cyan-500/40"
                  : level === 3
                  ? "bg-purple-500/50"
                  : "bg-purple-500/80"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}