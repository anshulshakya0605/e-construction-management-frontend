import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  registerClientSchema,
  type RegisterClientFormValues,
} from "../schemas/auth.schema";

interface Props {
  onSubmit: (data: RegisterClientFormValues) => void;
  loading?: boolean;
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#090b10] px-4 py-3 text-sm text-white outline-none focus:border-sky-400";

export default function RegisterClientForm({ onSubmit, loading }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterClientFormValues>({
    resolver: zodResolver(registerClientSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <input
          {...register("name")}
          placeholder="Full name"
          className={inputClass}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
        )}
      </div>

      <div>
        <input
          {...register("email")}
          type="email"
          placeholder="Email address"
          className={inputClass}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
        )}
      </div>

      <div>
        <input
          {...register("password")}
          type="password"
          placeholder="Password (minimum 8 characters)"
          className={inputClass}
        />
        {errors.password && (
          <p className="mt-1 text-xs text-red-400">
            {errors.password.message}
          </p>
        )}
      </div>

      <div>
        <input
          {...register("confirmPassword")}
          type="password"
          placeholder="Confirm password"
          className={inputClass}
        />
        {errors.confirmPassword && (
          <p className="mt-1 text-xs text-red-400">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <button
        disabled={loading}
        className="w-full rounded-xl bg-sky-400 py-3 font-semibold text-slate-950 transition hover:bg-sky-300 disabled:opacity-50"
      >
        {loading ? "Creating account..." : "Create Client Account"}
      </button>
    </form>
  );
}