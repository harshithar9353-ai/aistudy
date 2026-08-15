"use client";

import { BookOpen, Brain, Layers, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { title: "Materials", value: "24", icon: BookOpen },
  { title: "Quizzes", value: "128", icon: Brain },
  { title: "Flashcards", value: "842", icon: Layers },
  { title: "Improvement", value: "+18%", icon: TrendingUp },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-3xl p-6"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
                <Icon className="w-6 h-6 text-cyan-400" />
              </div>
            </div>

            <div className="mt-4 text-sm text-white/60">{stat.title}</div>
            <div className="text-3xl font-bold mt-1">{stat.value}</div>
          </motion.div>
        );
      })}
    </div>
  );
}