import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useChangePassword } from "../hooks/useChangePassword";

export default function ChangePasswordPage() {
  const navigate = useNavigate();
  const { changePassword, loading, error } = useChangePassword();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    if (newPassword.length < 8) {
      setMessage("New password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("New passwords do not match.");
      return;
    }

    const success = await changePassword({
      currentPassword,
      newPassword,
    });

    if (success) {
      setMessage("Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#090b10] px-4 py-3 text-white outline-none focus:border-sky-400";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07080b] px-4 py-10 text-white">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111319] p-6 sm:p-10">
        <Link to="/" className="text-xl font-bold">
          E<span className="text-sky-400">-Construction</span>
        </Link>

        <h1 className="mt-8 text-2xl font-bold">Change Password</h1>
        <p className="mt-2 text-sm text-slate-400">
          Update your account password.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Current password"
            className={inputClass}
            required
          />

          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password"
            className={inputClass}
            required
          />

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className={inputClass}
            required
          />

          {message && (
            <p className="rounded-xl bg-sky-500/10 p-3 text-sm text-sky-400">
              {message}
            </p>
          )}

          {error && (
            <p className="rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            disabled={loading}
            className="w-full rounded-xl bg-sky-400 py-3 font-semibold text-slate-950 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Change Password"}
          </button>
        </form>

        <button
          onClick={() => navigate(-1)}
          className="mt-5 w-full text-sm text-slate-400 hover:text-white"
        >
          Go Back
        </button>
      </section>
    </main>
  );
}