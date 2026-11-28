import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import ResetPasswordForm from "../components/ResetPasswordForm";
import { resetPasswordApi } from "../api/auth.api";
import type { ResetPasswordFormValues } from "../schemas/auth.schema";

interface State {
  token?: string;
}

export default function ResetPasswordPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = (location.state ?? {}) as State;
  const token = state.token ?? "";

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (data: ResetPasswordFormValues) => {
    setLoading(true);
    setError("");

    try {
      await resetPasswordApi({
        token,
        password: data.password,
      });

      navigate("/login", {
        state: { message: "Password reset successfully." },
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to reset password",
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

        <h1 className="mt-8 text-2xl font-bold">Create new password</h1>
        <p className="mt-2 text-sm text-slate-400">
          Choose a secure password for your account.
        </p>

        {error && (
          <p className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="mt-7">
          <ResetPasswordForm onSubmit={handleSubmit} loading={loading} />
        </div>
      </section>
    </main>
  );
}