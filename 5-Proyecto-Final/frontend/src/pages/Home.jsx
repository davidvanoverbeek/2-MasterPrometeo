import { Link } from "react-router-dom";
import { useAuth } from "../context/auth";

const Home = () => {
  const {token} = useAuth()
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-6 text-center">
      <p className="rounded-full border border-highlight/30 bg-highlight/10 px-4 py-2 text-sm font-semibold tracking-wide text-highlight">
        ORGANIZA TU DÍA
      </p>
      <h1 className="text-5xl font-bold tracking-tight text-secondary sm:text-6xl">
        Menos pendientes,
        <span className="block text-highlight">más hecho.</span>
      </h1>
      <p className="max-w-xl text-lg leading-relaxed text-secondary/70">
        DoIt te ayuda a organizar tus tareas y a centrarte en lo que importa.
      </p>
      {!token &&
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Link
          className="rounded-lg bg-highlight px-6 py-3 font-semibold text-white transition-colors hover:bg-highlight/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
          to="/register">
          Crear cuenta
        </Link>
        <Link
          className="rounded-lg border border-secondary/20 px-6 py-3 font-semibold text-secondary transition-colors hover:bg-secondary/10"
          to="/login">
          Ya tengo cuenta
        </Link>
      </div>}
    </section>
  );
};

export default Home;
