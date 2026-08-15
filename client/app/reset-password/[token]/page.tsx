"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Lock, Eye, EyeOff } from "lucide-react";

export default function ResetPasswordPage() {
  const params = useParams();
  const router = useRouter();

  const token = params?.token as string;

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const resetPassword = async () => {
    if (!password || !confirmPassword) {
      alert("Please enter both passwords");
      return;
    }

    if (password.length < 6) {
      alert(
        "Password must be at least 6 characters"
      );
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!token) {
      alert("Invalid password reset link");
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/reset-password/${token}`,
        {
          password,
        }
      );

      alert(
        "Password reset successful! Please login with your new password."
      );

      router.push("/login");
    } catch (err: any) {
      console.error(
        "RESET PASSWORD ERROR:",
        err
      );

      alert(
        err.response?.data?.message ||
          "Failed to reset password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-[#050816] text-white">

      <div className="glass rounded-3xl p-8 w-full max-w-md space-y-6 border border-white/10">

        <div className="text-center">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>

          <h1 className="text-3xl font-bold">
            Reset Password
          </h1>

          <p className="text-white/60 mt-2">
            Create a new password for your
            StudySync AI account.
          </p>

        </div>

        {/* New Password */}
        <div className="relative">

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="New password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full glass rounded-2xl p-4 pr-12 bg-transparent outline-none border border-white/10 focus:border-cyan-400"
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
          >
            {showPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>

        </div>

        {/* Confirm Password */}
        <div className="relative">

          <input
            type={
              showConfirmPassword
                ? "text"
                : "password"
            }
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
            className="w-full glass rounded-2xl p-4 pr-12 bg-transparent outline-none border border-white/10 focus:border-cyan-400"
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(
                !showConfirmPassword
              )
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
          >
            {showConfirmPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>

        </div>

        <button
          onClick={resetPassword}
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 font-semibold disabled:opacity-50"
        >
          {loading
            ? "Resetting..."
            : "Reset Password"}
        </button>

        <p className="text-center text-sm text-white/40">
          Password reset links expire after
          15 minutes.
        </p>

      </div>
    </main>
  );
}