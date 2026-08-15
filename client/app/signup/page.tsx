"use client";

import { useState } from "react";
import axios from "axios";
import { User, Mail, Lock } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/signup`,
        { name, email, password }
      );

      alert("Account created successfully!");
      router.push("/login");
    } catch (err: any) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="glass rounded-3xl p-8 w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Create Account</h1>
          <p className="text-white/60 mt-2">Start studying smarter</p>
        </div>

        <div className="space-y-4">
          <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3">
            <User className="text-white/50" />
            <input
              placeholder="Full Name"
              className="bg-transparent outline-none flex-1"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3">
            <Mail className="text-white/50" />
            <input
              type="email"
              placeholder="Email"
              className="bg-transparent outline-none flex-1"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3">
            <Lock className="text-white/50" />
            <input
              type="password"
              placeholder="Password"
              className="bg-transparent outline-none flex-1"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={signup}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 font-semibold"
        >
          Create Account
        </button>

        <div className="text-center text-sm text-white/60">
          Already have an account?{" "}
          <a href="/login" className="text-cyan-400">
            Sign in
          </a>
        </div>
      </div>
    </main>
  );
}