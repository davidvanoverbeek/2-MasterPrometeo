import { memo } from "react";
import TaskCard from "./TaskCard";

const TaskList = memo(({ tasks, onEdit, onDelete }) => {
  if (!tasks?.length) {
    return (
      <p className="rounded-2xl border border-dashed border-secondary/20 p-8 text-center text-secondary/60">
        No hay tareas todavía. Añade una para empezar.
      </p>
    );
  }

  return (
    <section aria-label="Lista de tareas" className="grid gap-4 sm:grid-cols-2">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
});

export default TaskList;
