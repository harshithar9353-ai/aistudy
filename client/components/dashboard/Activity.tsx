"use client";

const activities = [
  { time: "10:30 AM", text: "Generated DBMS summary" },
  { time: "11:15 AM", text: "Completed Operating Systems quiz" },
  { time: "1:00 PM", text: "Reviewed 20 flashcards" },
  { time: "3:45 PM", text: "Asked AI about Normalization" },
];

export default function Activity() {
  return (
    <div className="glass rounded-3xl p-6">
      <h3 className="text-xl font-bold mb-6">Recent Activity</h3>

      <div className="space-y-5">
        {activities.map((a, i) => (
          <div key={i} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-cyan-400" />
              {i !== activities.length - 1 && (
                <div className="w-px flex-1 bg-white/10 mt-2" />
              )}
            </div>

            <div>
              <div className="text-sm text-white/50">{a.time}</div>
              <div className="font-medium mt-1">{a.text}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}