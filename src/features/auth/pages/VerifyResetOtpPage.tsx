import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import VerifyOtpForm from "../components/VerifyOtpForm";
import { verifyResetOtpApi } from "../api/auth.api";
import type { VerifyOtpFormValues } from "../schemas/auth.schema";

interface State {
  email?: string;
  ticket?: string;
}

export default function VerifyResetOtpPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = (location.state ?? {}) as State;
  const email = state.email ?? "";
  const ticket = state.ticket ?? "";

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async ({ otp }: VerifyOtpFormValues) => {
    setLoading(true);
    setError("");

    try {
      const result = await verifyResetOtpApi({ email, otp });

      navigate("/reset-password", {
        state: {
          email,
          token: (result as { token?: string })?.token ?? ticket,
        },
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Invalid OTP",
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

        <h1 className="mt-8 text-2xl font-bold">Verify reset OTP</h1>
        <p className="mt-2 text-sm text-slate-400">
          Enter the OTP sent to {email}.
        </p>

        {error && (
          <p className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="mt-7">
          <VerifyOtpForm onSubmit={handleSubmit} loading={loading} />
        </div>
      </section>
    </main>
  );
}