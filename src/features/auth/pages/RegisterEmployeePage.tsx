import { Link, useNavigate } from "react-router-dom";
import RegisterEmployeeForm from "../components/RegisterEmployeeForm";
import { useRegister } from "../hooks/useRegister";
import { registerEmployeeThunk } from "../redux/auth.slice";
import type { RegisterEmployeeFormValues } from "../schemas/auth.schema";

export default function RegisterEmployeePage() {
  const navigate = useNavigate();
  const { registerEmployee } = useRegister();

  const handleRegister = async (data: RegisterEmployeeFormValues) => {
    const { confirmPassword, ...payload } = data;

    const result = await registerEmployee(payload);

    if (registerEmployeeThunk.fulfilled.match(result)) {
      navigate("/verify-email", {
        state: {
          email: data.email,
          type: "EMPLOYEE",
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

          <h1 className="mt-8 text-3xl font-bold">Employee Registration</h1>
          <p className="mt-2 text-sm text-slate-400">
            Create an employee account to join the platform.
          </p>

          <div className="mt-7">
            <RegisterEmployeeForm onSubmit={handleRegister} />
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