"use client";

import { Search, Bell, LogOut } from "lucide-react";

interface HeaderProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function Header({ search, setSearch }: HeaderProps) {
  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "{}")
      : {};

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="glass rounded-3xl p-5 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold">
          Welcome back, {user?.name || "Student"} 👋
        </h1>

        <p className="text-white/60 mt-1">
          Ready to ace your exams today?
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3 w-80">
          <Search className="text-white/40" size={20} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes, topics, summaries..."
            className="bg-transparent outline-none flex-1 text-white placeholder:text-white/40"
          />
        </div>

        <button
          className="w-12 h-12 rounded-2xl glass flex items-center justify-center hover:bg-white/5"
        >
          <Bell size={20} />
        </button>

        <button
          onClick={logout}
          className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-red-400 hover:bg-red-500/10"
        >
          <LogOut size={20} />
        </button>
      </div>
    </div>
  );
}