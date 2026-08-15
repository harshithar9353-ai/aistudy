"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function SettingsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    setName(user.name || "");
    setEmail(user.email || "");
  }, []);

  const saveProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/profile`,
        { name, email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Profile updated successfully");
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to update profile");
    }
  };

  const updatePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill all password fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/password`,
        { currentPassword, newPassword },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Password updated successfully");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      // Force re-login
      localStorage.removeItem("token");
      window.location.href = "/login";
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to update password");
    }
  };

  return (
    <ProtectedRoute>
      <main className="min-h-screen p-6 bg-[#050816] text-white">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="glass rounded-3xl p-8 border border-white/10">
            <h1 className="text-3xl font-bold mb-2">Settings</h1>
            <p className="text-white/60">
              Manage your StudySync AI account and preferences.
            </p>
          </div>

          {/* Account */}
          <div className="glass rounded-3xl p-8 border border-white/10">
            <h2 className="text-xl font-semibold mb-6">Account</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-white/70 mb-2">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl p-4 bg-[#1f2437] text-white border border-white/10 outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-white/70 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl p-4 bg-[#1f2437] text-white border border-white/10 outline-none focus:border-cyan-400"
                />
              </div>

              <button
                onClick={saveProfile}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold"
              >
                Save Changes
              </button>
            </div>
          </div>

          {/* Change Password */}
          <div className="glass rounded-3xl p-8 border border-white/10">
            <h2 className="text-xl font-semibold mb-6">Change Password</h2>

            <div className="space-y-4">
              <input
                type="password"
                placeholder="Current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full rounded-2xl p-4 bg-[#1f2437] text-white border border-white/10 outline-none focus:border-cyan-400"
              />

              <input
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-2xl p-4 bg-[#1f2437] text-white border border-white/10 outline-none focus:border-cyan-400"
              />

              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-2xl p-4 bg-[#1f2437] text-white border border-white/10 outline-none focus:border-cyan-400"
              />

              <button
                onClick={updatePassword}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold"
              >
                Update Password
              </button>
            </div>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}