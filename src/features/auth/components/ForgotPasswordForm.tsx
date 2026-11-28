import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "../schemas/auth.schema";

interface Props {
  onSubmit: (data: ForgotPasswordFormValues) => void;
  loading?: boolean;
}

export default function ForgotPasswordForm({ onSubmit, loading }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input
        {...register("email")}
        type="email"
        placeholder="Registered email"
        className="w-full rounded-xl border border-white/10 bg-[#090b10] px-4 py-3 text-white outline-none focus:border-sky-400"
      />

      {errors.email && (
        <p className="text-xs text-red-400">{errors.email.message}</p>
      )}

      <button
        disabled={loading}
        className="w-full rounded-xl bg-sky-400 py-3 font-semibold text-slate-950 disabled:opacity-50"
      >
        {loading ? "Sending OTP..." : "Send Reset OTP"}
      </button>
    </form>
  );
}