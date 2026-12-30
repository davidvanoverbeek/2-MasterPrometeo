import { memo } from "react";
import { NavLink } from "react-router-dom";

const Navbar = memo(({ token, onLogout }) => {
  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-highlight text-white"
        : "text-secondary/80 hover:bg-secondary/10 hover:text-secondary"
    }`;

  return (
    <nav
      aria-label="Navegación principal"
      className="border-b border-secondary/10 pb-5">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <NavLink
          to="/"
          className="text-2xl font-bold tracking-tight text-secondary">
          DoIt<span className="text-highlight">.</span>
        </NavLink>
        <ul className="flex flex-wrap items-center justify-center gap-2">
          <li>
            <NavLink to="/" className={linkClass}>
              Inicio
            </NavLink>
          </li>
          {token ? (
            <>
              <li>
                <NavLink to="/dashboard" className={linkClass}>
                  Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink to="/profile" className={linkClass}>
                  Perfil
                </NavLink>
              </li>
              <li>
                <button
                  className="rounded-full px-4 py-2 text-sm font-medium text-secondary/80 transition-colors hover:bg-secondary/10 hover:text-secondary focus-visible:outline-2 focus-visible:outline-highlight"
                  onClick={onLogout}>
                  Cerrar sesión
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to="/login" className={linkClass}>
                  Acceder
                </NavLink>
              </li>
              <li>
                <NavLink to="/register" className={linkClass}>
                  Crear cuenta
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
});

export default Navbar;
