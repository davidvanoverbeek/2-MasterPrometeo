import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import { useAuth } from "../context/auth";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm();

  const onSubmit = async (data) => {
    const res = await loginUser(data);
    if (res.error) {
      setError("root", { message: res.error });
    }

    login(res.token, res.user);
    navigate("/dashboard");
  };

  return (
    <section className="mx-auto w-full max-w-md">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          Bienvenido de nuevo
        </h1>
        <p className="mt-2 text-secondary/60">Accede a tu espacio de tareas.</p>
      </header>
      <form
        className="space-y-5 rounded-2xl bg-secondary p-6 text-primary shadow-xl sm:p-8"
        onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label className="block text-sm font-semibold" htmlFor="email">
            Correo electrónico
          </label>
          <input
            className="w-full rounded-lg border border-primary/15 bg-white px-4 py-3 outline-none transition focus:border-highlight focus:ring-2 focus:ring-highlight/20"
            type="email"
            id="email"
            placeholder="email@email.com"
            {...register("email", {
              required: "El email es obligatorio",
            })}
          />
          {errors.email && (
            <p className="text-sm text-highlight">{errors.email.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold" htmlFor="password">
            Contraseña
          </label>
          <input
            className="w-full rounded-lg border border-primary/15 bg-white px-4 py-3 outline-none transition focus:border-highlight focus:ring-2 focus:ring-highlight/20"
            type="password"
            id="password"
            placeholder="Password"
            {...register("password", {
              required: "La contraseña es obligatoria",
            })}
          />
          {errors.password && (
            <p className="text-sm text-highlight">{errors.password.message}</p>
          )}
        </div>
        <button
          className="w-full rounded-lg bg-highlight px-4 py-3 font-semibold text-white transition-colors hover:bg-highlight/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
          type="submit">
          Entrar
        </button>
        {errors.root && (
          <p className="text-sm text-highlight" role="alert">
            {errors.root.message}
          </p>
        )}
      </form>
    </section>
  );
};

export default Login;
