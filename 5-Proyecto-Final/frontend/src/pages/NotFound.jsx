import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-6xl font-bold text-highlight">404</p>
      <h1 className="text-2xl font-semibold">Página no encontrada</h1>
      <Link className="font-semibold text-highlight hover:underline" to="/">
        Volver al inicio
      </Link>
    </section>
  );
};

export default NotFound;
