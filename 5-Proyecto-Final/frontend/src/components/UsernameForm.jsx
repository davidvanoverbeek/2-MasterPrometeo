import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { updateUsername } from "../services/api";
import { useAuth } from "../context/auth";

const UsernameForm = ({ onMessage }) => {
  const { token, user, loadUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm({ defaultValues: { username: user?.username || "" } });

  useEffect(() => {
    reset({ username: user?.username || "" });
  }, [user, reset]);

  const onSubmit = async (data) => {
    const res = await updateUsername(token, data.username);

    if (res.error) {
      setError("root", { message: res.error });
      return;
    }

    loadUser();
    onMessage("Username modificado correctamente");
  };

  return (
    <form
      className="space-y-4 rounded-2xl bg-secondary p-5 text-primary shadow-lg sm:p-6"
      onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-xl font-bold">Cambiar el nombre</h2>
      <label className="block text-sm font-semibold" htmlFor="profile-username">
        Nombre de usuario
      </label>
      <input
        className="w-full rounded-lg border border-primary/15 bg-white px-4 py-3 outline-none transition focus:border-highlight focus:ring-2 focus:ring-highlight/20"
        id="profile-username"
        type="text"
        {...register("username", {
          required: "El username es obligatorio",
          minLength: { value: 3, message: "Mínimo 3 caracteres" },
        })}
      />
      {errors.username && (
        <p className="text-sm text-highlight">{errors.username.message}</p>
      )}
      {errors.root && (
        <p className="text-sm text-highlight" role="alert">
          {errors.root.message}
        </p>
      )}
      <button
        className="w-full rounded-lg bg-highlight px-4 py-3 font-semibold text-white transition-colors hover:bg-highlight/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
        type="submit">
        Guardar cambios
      </button>
    </form>
  );
};

export default UsernameForm;
