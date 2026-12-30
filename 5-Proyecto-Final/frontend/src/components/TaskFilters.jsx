import { memo } from "react";

const TaskFilters = memo(({ filters, setFilters }) => {
  return (
    <section
      aria-label="Filtros de tareas"
      className="grid gap-3 rounded-2xl border border-secondary/10 bg-secondary/5 p-4 sm:grid-cols-2">
      <select
        aria-label="Filtrar por estado"
        className="min-w-0 rounded-lg border border-secondary/15 bg-primary px-3 py-3 text-secondary outline-none focus:border-highlight focus:ring-2 focus:ring-highlight/20"
        value={filters.status}
        onChange={(ev) => setFilters({ ...filters, status: ev.target.value })}>
        <option value="">Todos los estados</option>
        <option value="pending">Pendientes</option>
        <option value="completed">Completadas</option>
      </select>
      <input
        aria-label="Filtrar por fecha"
        className="min-w-0 rounded-lg border border-secondary/15 bg-primary px-3 py-3 text-secondary outline-none focus:border-highlight focus:ring-2 focus:ring-highlight/20"
        type="date"
        value={filters.date}
        onChange={(ev) => setFilters({ ...filters, date: ev.target.value })}
      />
      <select
        aria-label="Ordenar tareas"
        className="min-w-0 rounded-lg border border-secondary/15 bg-primary px-3 py-3 text-secondary outline-none focus:border-highlight focus:ring-2 focus:ring-highlight/20 sm:col-span-2"
        value={filters.sort}
        onChange={(ev) => setFilters({ ...filters, sort: ev.target.value })}>
        <option value="">Sin ordenar</option>
        <option value="date_asc">Fecha ascendente</option>
        <option value="date_desc">Fecha descendiente</option>
        <option value="status_asc">Estado ascendente</option>
        <option value="status_desc">Estado descendiente</option>
      </select>
    </section>
  );
});

export default TaskFilters;
