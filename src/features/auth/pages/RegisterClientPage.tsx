import { Link, useNavigate } from "react-router-dom";
import RegisterClientForm from "../components/RegisterClientForm";
import { useRegister } from "../hooks/useRegister";
import { registerClientThunk } from "../redux/auth.slice";
import type { RegisterClientFormValues } from "../schemas/auth.schema";

export default function RegisterClientPage() {
  const navigate = useNavigate();
  const { registerClient } = useRegister();

  const handleRegister = async (data: RegisterClientFormValues) => {
    const { confirmPassword, ...payload } = data;

    const result = await registerClient(payload);

    if (registerClientThunk.fulfilled.match(result)) {
      navigate("/verify-email", {
        state: {
          email: data.email,
          type: "CLIENT",
        },
      });
    }
  };

  return (
    <main className="min-h-screen bg-[#07080b] px-4 py-10 text-white">
      <div className="mx-auto flex min-h-[80vh] max-w-xl items-center justify-center">
        <section className="w-full rounded-3xl border border-white/10 bg-[#111319] p-6 sm:p-10">
          <Link to="/" className="text-xl font-bold">
            E<span className="text-sky-400">-Construction</span>
          </Link>

          <h1 className="mt-8 text-3xl font-bold">Create Client Account</h1>
          <p className="mt-2 text-sm text-slate-400">
            Register to manage your construction projects.
          </p>

          <div className="mt-7">
            <RegisterClientForm onSubmit={handleRegister} />
          </div>

          <p className="mt-6 text-center text-sm text-slate-400">
            Already registered?{" "}
            <Link to="/login" className="text-sky-400">
              Login
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}