import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  verifyOtpSchema,
  type VerifyOtpFormValues,
} from "../schemas/auth.schema";

interface Props {
  onSubmit: (data: VerifyOtpFormValues) => void;
  loading?: boolean;
  onResend?: () => void;
}

export default function VerifyOtpForm({
  onSubmit,
  loading,
  onResend,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyOtpFormValues>({
    resolver: zodResolver(verifyOtpSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input
        {...register("otp")}
        inputMode="numeric"
        maxLength={6}
        placeholder="Enter 6-digit OTP"
        className="w-full rounded-xl border border-white/10 bg-[#090b10] px-4 py-3 text-center tracking-[0.4em] text-white outline-none focus:border-sky-400"
      />

      {errors.otp && (
        <p className="text-center text-xs text-red-400">
          {errors.otp.message}
        </p>
      )}

      <button
        disabled={loading}
        className="w-full rounded-xl bg-sky-400 py-3 font-semibold text-slate-950 disabled:opacity-50"
      >
        {loading ? "Verifying..." : "Verify OTP"}
      </button>

      {onResend && (
        <button
          type="button"
          onClick={onResend}
          className="w-full text-sm text-sky-400 hover:text-sky-300"
        >
          Resend OTP
        </button>
      )}
    </form>
  );
}