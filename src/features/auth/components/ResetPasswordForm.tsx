import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "../schemas/auth.schema";

interface Props {
  onSubmit: (data: ResetPasswordFormValues) => void;
  loading?: boolean;
}

export default function ResetPasswordForm({ onSubmit, loading }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input
        {...register("password")}
        type="password"
        placeholder="New password"
        className="w-full rounded-xl border border-white/10 bg-[#090b10] px-4 py-3 text-white outline-none focus:border-sky-400"
      />

      {errors.password && (
        <p className="text-xs text-red-400">{errors.password.message}</p>
      )}

      <input
        {...register("confirmPassword")}
        type="password"
        placeholder="Confirm new password"
        className="w-full rounded-xl border border-white/10 bg-[#090b10] px-4 py-3 text-white outline-none focus:border-sky-400"
      />

      {errors.confirmPassword && (
        <p className="text-xs text-red-400">
          {errors.confirmPassword.message}
        </p>
      )}

      <button
        disabled={loading}
        className="w-full rounded-xl bg-sky-400 py-3 font-semibold text-slate-950 disabled:opacity-50"
      >
        {loading ? "Updating..." : "Reset Password"}
      </button>
    </form>
  );
}