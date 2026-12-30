import { useForm } from "react-hook-form";
import { updateAvatar } from "../services/api";
import { useAuth } from "../context/auth";

const AvatarForm = ({ onMessage }) => {
  const { token, loadUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    if (!data.avatar?.[0]) {
      setError("avatar", { message: "Selecciona una imagen" });
      return;
    }

    const formData = new FormData();
    formData.append("avatar", data.avatar[0]);

    const res = await updateAvatar(token, formData);

    if (res.error) {
      setError("root", { message: res.error });
      return;
    }

    loadUser();
    onMessage("Avatar actualizado correctamente");
    reset();
  };

  return (
    <form
      className="space-y-4 rounded-2xl bg-secondary p-5 text-primary shadow-lg sm:p-6"
      onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-xl font-bold">Cambiar avatar</h2>
      <label className="block text-sm font-semibold" htmlFor="profile-avatar">
        Elige una imagen
      </label>
      <input
        className="w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-primary/5 file:px-4 file:py-2 file:font-semibold hover:file:bg-primary/10"
        id="profile-avatar"
        type="file"
        accept="image/*"
        {...register("avatar")}
      />
      {errors.avatar && (
        <p className="text-sm text-highlight">{errors.avatar.message}</p>
      )}
      {errors.root && (
        <p className="text-sm text-highlight" role="alert">
          {errors.root.message}
        </p>
      )}
      <button
        className="w-full rounded-lg bg-highlight px-4 py-3 font-semibold text-white transition-colors hover:bg-highlight/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
        type="submit">
        Guardar avatar
      </button>
    </form>
  );
};

export default AvatarForm;
