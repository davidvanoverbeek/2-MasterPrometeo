import { memo, useCallback } from "react";

const TaskCard = memo(({ task, onEdit, onDelete }) => {
  const handlerEdit = useCallback(() => onEdit(task), [task, onEdit]);
  const handlerDelete = useCallback(
    () => onDelete(task._id),
    [task._id, onDelete],
  );

  return (
    <article className="flex flex-col justify-between gap-5 rounded-2xl bg-secondary p-5 text-primary shadow-lg">
      <div className="space-y-3">
        <h3 className="break-words text-lg font-bold">{task.title}</h3>
        <p className="text-sm text-primary/60">{task.date?.slice(0, 10)}</p>
        <p
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            task.status === "completed"
              ? "bg-emerald-100 text-emerald-800"
              : "bg-highlight/10 text-highlight"
          }`}>
          {task.status === "completed" ? "Completada" : "Pendiente"}
        </p>
      </div>
      <div className="flex gap-2 border-t border-primary/10 pt-4">
        <button
          className="flex-1 rounded-lg border border-primary/15 px-3 py-2 text-sm font-semibold transition-colors hover:bg-primary/5"
          onClick={handlerEdit}>
          Editar
        </button>
        <button
          className="flex-1 rounded-lg px-3 py-2 text-sm font-semibold text-highlight transition-colors hover:bg-highlight/10"
          onClick={handlerDelete}>
          Borrar
        </button>
      </div>
    </article>
  );
});

export default TaskCard;
