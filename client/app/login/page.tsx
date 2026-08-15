"use client";

import { useState } from "react";
import axios from "axios";
import { Mail, Lock } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
        { email, password }
      );

      // Save token and user
      localStorage.setItem("token", res.data.token);

      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }

      // Redirect to dashboard
      window.location.href = "/dashboard";
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-[#050816] text-white">
      <div className="glass rounded-3xl p-8 w-full max-w-md space-y-6 border border-white/10">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="text-white/60 mt-2">Login to StudySync AI</p>
        </div>

        <div className="space-y-4">
          <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3 border border-white/10">
            <Mail className="text-white/50" />
            <input
              type="email"
              placeholder="Email"
              className="bg-transparent outline-none flex-1 text-white placeholder:text-white/40"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3 border border-white/10">
            <Lock className="text-white/50" />
            <input
              type="password"
              placeholder="Password"
              className="bg-transparent outline-none flex-1 text-white placeholder:text-white/40"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") login();
              }}
            />
          </div>
        </div>

        <button
          onClick={login}
          disabled={loading}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 font-semibold disabled:opacity-50 hover:scale-[1.01] transition"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <div className="flex justify-between text-sm text-white/60">
          <a href="/forgot-password" className="hover:text-cyan-400">
            Forgot password?
          </a>

          <a href="/signup" className="hover:text-cyan-400">
            Create account
          </a>
        </div>
      </div>
    </main>
  );
}