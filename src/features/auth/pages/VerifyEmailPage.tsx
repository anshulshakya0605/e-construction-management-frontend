import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import VerifyOtpForm from "../components/VerifyOtpForm";
import {
  verifyEmailApi,
  resendVerificationOtpApi,
} from "../api/auth.api";

import type { VerifyOtpFormValues } from "../schemas/auth.schema";

interface LocationState {
  email?: string;
  type?: "CLIENT" | "EMPLOYEE";
}

export default function VerifyEmailPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = (location.state ?? {}) as LocationState;
  const email = state.email ?? "";
  const type = state.type ?? "CLIENT";

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleVerify = async ({ otp }: VerifyOtpFormValues) => {
    setLoading(true);
    setError("");
    setMessage("");

    try {
      await verifyEmailApi({ email, otp });

      setMessage("Email verified successfully.");

      if (type === "EMPLOYEE") {
        setTimeout(() => navigate("/login"), 1000);
      } else {
        setTimeout(() => navigate("/login"), 1000);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "OTP verification failed",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setMessage("");

    try {
      await resendVerificationOtpApi({ email });
      setMessage("A new OTP has been sent to your email.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to resend OTP",
      );
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07080b] px-4 py-10 text-white">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111319] p-6 sm:p-10">
        <Link to="/" className="text-xl font-bold">
          E<span className="text-sky-400">-Construction</span>
        </Link>

        <h1 className="mt-8 text-2xl font-bold">Verify your email</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Enter the OTP sent to{" "}
          <span className="text-white">{email || "your email"}</span>.
        </p>

        {message && (
          <p className="mt-4 rounded-xl bg-emerald-500/10 p-3 text-sm text-emerald-400">
            {message}
          </p>
        )}

        {error && (
          <p className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="mt-7">
          <VerifyOtpForm
            onSubmit={handleVerify}
            onResend={handleResend}
            loading={loading}
          />
        </div>
      </section>
    </main>
  );
}