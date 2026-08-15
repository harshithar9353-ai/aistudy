"use client";

import { useState } from "react";
import axios from "axios";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const sendLink = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/forgot-password`,
        { email }
      );

      alert("Reset link sent to your email");
    } catch {
      alert("Failed to send reset link");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="glass rounded-3xl p-8 w-full max-w-md space-y-6">
        <h1 className="text-3xl font-bold text-center">Forgot Password</h1>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full glass rounded-2xl p-4 bg-transparent outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={sendLink}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 font-semibold"
        >
          Send Reset Link
        </button>
      </div>
    </main>
  );
}