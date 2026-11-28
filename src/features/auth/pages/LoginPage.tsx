import { Link, useNavigate } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import { useLogin } from "../hooks/useLogin";
import { loginThunk } from "../redux/auth.slice";
import type { LoginFormValues } from "../schemas/auth.schema";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loading, error } = useLogin();

  const handleLogin = async (data: LoginFormValues) => {
    const result = await login(data);

    if (loginThunk.fulfilled.match(result)) {
      const role = result.payload.user.role;

      const dashboardRoutes = {
        ADMIN: "/admin/dashboard",
        EMPLOYEE: "/employee/dashboard",
        CLIENT: "/client/dashboard",
      };

      navigate(dashboardRoutes[role] ?? "/");
    }
  };

  return (
    <main className="min-h-screen bg-[#07080b] px-4 py-10 text-white">
      <div className="mx-auto grid min-h-[85vh] max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#111319] lg:grid-cols-2">
        {/* Brand section */}
        <section className="hidden flex-col justify-between bg-gradient-to-br from-sky-500/15 via-[#111319] to-[#07080b] p-12 lg:flex">
          <div>
            <Link to="/" className="text-2xl font-bold">
              E<span className="text-sky-400">-Construction</span>
            </Link>

            <p className="mt-3 text-sm text-slate-400">
              Construction management made simple.
            </p>
          </div>

          <div className="max-w-md">
            <h1 className="text-4xl font-bold leading-tight">
              Build smarter.
              <br />
              Manage better.
            </h1>

            <p className="mt-5 leading-7 text-slate-400">
              Manage projects, teams and construction operations
              from one connected platform.
            </p>
          </div>

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} E-Construction Management
          </p>
        </section>

        {/* Login section */}
        <section className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            <Link to="/" className="text-xl font-bold lg:hidden">
              E<span className="text-sky-400">-Construction</span>
            </Link>

            <h2 className="mt-6 text-3xl font-bold">Welcome back</h2>
            <p className="mt-2 text-sm text-slate-400">
              Sign in to access your account.
            </p>

            {error && (
              <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                {error}
              </div>
            )}

            <div className="mt-8">
              <LoginForm onSubmit={handleLogin} loading={loading} />
            </div>

            <div className="mt-5 text-right">
              <Link
                to="/forgot-password"
                className="text-sm text-sky-400 hover:text-sky-300"
              >
                Forgot password?
              </Link>
            </div>

            <p className="mt-8 text-center text-sm text-slate-400">
              Don't have an account?{" "}
              <Link
                to="/register/client"
                className="font-medium text-sky-400 hover:text-sky-300"
              >
                Create account
              </Link>
            </p>

            <div className="mt-5 text-center">
              <Link
                to="/register/employee"
                className="text-sm text-slate-500 hover:text-white"
              >
                Register as an employee
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}