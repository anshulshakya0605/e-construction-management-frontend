import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "../schemas/auth.schema";

interface Props {
  onSubmit: (data: LoginFormValues) => void;
  loading?: boolean;
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#090b10] px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400";

export default function LoginForm({ onSubmit, loading }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm text-slate-300">Email</label>
        <input
          {...register("email")}
          type="email"
          placeholder="you@example.com"
          className={inputClass}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm text-slate-300">Password</label>
        <input
          {...register("password")}
          type="password"
          placeholder="Enter your password"
          className={inputClass}
        />
        {errors.password && (
          <p className="mt-1 text-xs text-red-400">
            {errors.password.message}
          </p>
        )}
      </div>

      <button
        disabled={loading}
        className="w-full rounded-xl bg-sky-400 py-3 font-semibold text-slate-950 transition hover:bg-sky-300 disabled:opacity-50"
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}