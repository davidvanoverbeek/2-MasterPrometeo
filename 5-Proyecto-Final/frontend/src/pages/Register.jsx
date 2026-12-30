import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

const Register = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm();

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("username", data.username);
    formData.append("email", data.email);
    formData.append("password", data.password);

    if (data.avatar?.[0]) {
      formData.append("avatar", data.avatar[0]);
    }

    const res = await registerUser(formData);

    if (res.error || res.message) {
      setError("root", {
        message: res.error || res.message,
      });
      return;
    }

    navigate("/login");
  };

  return (
    <section className="mx-auto w-full max-w-md">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Crea tu cuenta</h1>
        <p className="mt-2 text-secondary/60">
          Empieza a organizar tus tareas.
        </p>
      </header>
      <form
        className="space-y-5 rounded-2xl bg-secondary p-6 text-primary shadow-xl sm:p-8"
        onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label className="block text-sm font-semibold" htmlFor="username">
            Nombre de usuario
          </label>
          <input
            className="w-full rounded-lg border border-primary/15 bg-white px-4 py-3 outline-none transition focus:border-highlight focus:ring-2 focus:ring-highlight/20"
            type="text"
            id="username"
            placeholder="Username"
            {...register("username", {
              required: "El username es obligatorio",
              minLength: { value: 3, message: "Mínimo 3 caracteres" },
            })}
          />
          {errors.username && (
            <p className="text-sm text-highlight">{errors.username.message}</p>
          )}
        </div>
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
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Email no válido",
              },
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
              required: "Contraseña obligatoria",
              minLength: { value: 8, message: "Mínimo 8 caracteres" },
            })}
          />
          {errors.password && (
            <p className="text-sm text-highlight">{errors.password.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold" htmlFor="avatar">
            Foto de perfil{" "}
            <span className="font-normal text-primary/50">(opcional)</span>
          </label>
          <input
            className="w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-primary/5 file:px-4 file:py-2 file:font-semibold hover:file:bg-primary/10"
            id="avatar"
            type="file"
            accept="image/*"
            {...register("avatar")}
          />
        </div>
        <button
          className="w-full rounded-lg bg-highlight px-4 py-3 font-semibold text-white transition-colors hover:bg-highlight/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
          type="submit">
          Crear cuenta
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

export default Register;
