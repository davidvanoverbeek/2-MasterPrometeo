import { memo, useCallback } from "react";

const TaskCard = memo(({ task, onEdit, onDelete }) => {
  const handlerEdit = useCallback(() => onEdit(task), [task, onEdit]);
  const handlerDelete = useCallback(
    () => onDelete(task._id),
    [task._id, onDelete],
  );

  return (
    <article>
      <h3>{task.title}</h3>
      <p>{task.date?.slice(0, 10)}</p>
      <p>{task.status}</p>
      <button onClick={handlerEdit}>Editar</button>
      <button onClick={handlerDelete}>Borrar</button>
    </article>
  );
});

export default TaskCard;
