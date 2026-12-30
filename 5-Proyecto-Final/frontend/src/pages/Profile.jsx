import { useState } from "react";
import { useAuth } from "../context/auth";
import UsernameForm from "../components/UsernameForm";
import PasswordForm from "../components/PasswordForm";
import AvatarForm from "../components/AvatarForm";

const Profile = () => {
  const { user } = useAuth();
  const [message, setMessage] = useState("");

  return (
    <section className="space-y-8">
      <header className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        {user?.avatar && (
          <img
            className="h-20 w-20 rounded-full border-2 border-highlight object-cover"
            src={user?.avatar}
            alt={user?.username || "Avatar de usuario"}
          />
        )}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-highlight">
            Tu cuenta
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Perfil</h1>
          <p className="mt-1 text-secondary/60">
            Actualiza tus datos personales y de acceso.
          </p>
        </div>
      </header>
      {message && (
        <p
          className="rounded-lg border border-highlight/30 bg-highlight/10 px-4 py-3 text-sm text-secondary"
          role="status">
          {message}
        </p>
      )}
      <div className="grid gap-5 md:grid-cols-2">
        <UsernameForm onMessage={setMessage} />
        <PasswordForm onMessage={setMessage} />
        <AvatarForm onMessage={setMessage} />
      </div>
    </section>
  );
};

export default Profile;
