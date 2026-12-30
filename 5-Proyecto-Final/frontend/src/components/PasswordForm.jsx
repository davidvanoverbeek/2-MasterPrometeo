import { useForm, useWatch } from "react-hook-form";
import { updatePassword } from "../services/api";
import { useAuth } from "../context/auth";

const PasswordForm = ({ onMessage }) => {
  const { token } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
    control,
  } = useForm();

  const newPassword = useWatch({ control, name: "newPassword" });

  const onSubmit = async (data) => {
    const res = await updatePassword(
      token,
      data.currentPassword,
      data.newPassword,
    );

    if (!res.message || res.error) {
      setError("root", {
        message: res.message || res.error || "Error al cambiar la contraseña",
      });
      return;
    }

    onMessage(res.message);
    reset();
  };

  return (
    <form
      className="space-y-4 rounded-2xl bg-secondary p-5 text-primary shadow-lg sm:p-6"
      onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-xl font-bold">Cambiar contraseña</h2>
      <label className="block text-sm font-semibold" htmlFor="current-password">
        Contraseña actual
      </label>
      <input
        className="w-full rounded-lg border border-primary/15 bg-white px-4 py-3 outline-none transition focus:border-highlight focus:ring-2 focus:ring-highlight/20"
        id="current-password"
        type="password"
        placeholder="Contraseña actual"
        {...register("currentPassword", {
          required: "introduce la contraseña actual",
        })}
      />
      {errors.currentPassword && (
        <p className="text-sm text-highlight">
          {errors.currentPassword.message}
        </p>
      )}
      <label className="block text-sm font-semibold" htmlFor="new-password">
        Nueva contraseña
      </label>
      <input
        className="w-full rounded-lg border border-primary/15 bg-white px-4 py-3 outline-none transition focus:border-highlight focus:ring-2 focus:ring-highlight/20"
        id="new-password"
        type="password"
        placeholder="Contraseña nueva"
        {...register("newPassword", {
          required: "Introduce la nueva contraseña",
          minLength: { value: 8, message: "Mínimo 8 caracteres" },
        })}
      />
      {errors.newPassword && (
        <p className="text-sm text-highlight">{errors.newPassword.message}</p>
      )}
      <label className="block text-sm font-semibold" htmlFor="confirm-password">
        Confirmar nueva contraseña
      </label>
      <input
        className="w-full rounded-lg border border-primary/15 bg-white px-4 py-3 outline-none transition focus:border-highlight focus:ring-2 focus:ring-highlight/20"
        id="confirm-password"
        type="password"
        placeholder="Confirma nueva contraseña"
        {...register("confirmPassword", {
          required: "Confirma la nueva contraseña",
          validate: (value) =>
            value === newPassword || "Las contraseñas no coinciden",
        })}
      />
      {errors.confirmPassword && (
        <p className="text-sm text-highlight">
          {errors.confirmPassword.message}
        </p>
      )}
      <button
        className="w-full rounded-lg bg-highlight px-4 py-3 font-semibold text-white transition-colors hover:bg-highlight/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
        type="submit">
        Guardar contraseña
      </button>
      {errors.root && (
        <p className="text-sm text-highlight" role="alert">
          {errors.root.message}
        </p>
      )}
    </form>
  );
};

export default PasswordForm;
