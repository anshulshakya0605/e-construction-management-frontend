import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import ForgotPasswordForm from "../components/ForgotPasswordForm";
import { forgotPasswordApi } from "../api/auth.api";
import type { ForgotPasswordFormValues } from "../schemas/auth.schema";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (data: ForgotPasswordFormValues) => {
    setLoading(true);
    setError("");

    try {
      const result = await forgotPasswordApi(data);

      navigate("/verify-reset-otp", {
        state: {
          email: data.email,
          ticket: (result as { ticket?: string })?.ticket,
        },
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to send reset OTP",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07080b] px-4 py-10 text-white">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111319] p-6 sm:p-10">
        <Link to="/" className="text-xl font-bold">
          E<span className="text-sky-400">-Construction</span>
        </Link>

        <h1 className="mt-8 text-2xl font-bold">Forgot password?</h1>
        <p className="mt-2 text-sm text-slate-400">
          Enter your registered email to receive a reset OTP.
        </p>

        {error && (
          <p className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="mt-7">
          <ForgotPasswordForm onSubmit={handleSubmit} loading={loading} />
        </div>

        <Link
          to="/login"
          className="mt-6 block text-center text-sm text-sky-400"
        >
          Back to Login
        </Link>
      </section>
    </main>
  );
}