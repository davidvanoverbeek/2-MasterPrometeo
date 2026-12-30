import { memo, useEffect } from "react";
import { useForm } from "react-hook-form";

const TaskForm = memo(({ onSubmitTask, taskToEdit, clearTaskToEdit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({ defaultValues: { title: "", date: "", status: "pending" } });

  useEffect(() => {
    if (taskToEdit) {
      setValue("title", taskToEdit.title);
      setValue("date", taskToEdit.date);
      setValue("status", taskToEdit.status);
    }
  }, [taskToEdit, setValue]);

  const onSubmit = (data) => {
    onSubmitTask(data);
    reset();
  };

  const handleCancel = () => {
    clearTaskToEdit();
    reset();
  };

  return (
    <form
      className="space-y-4 rounded-2xl bg-secondary p-5 text-primary shadow-lg sm:p-6"
      onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-xl font-bold">
        {taskToEdit ? "Editar tarea" : "Añadir tarea"}
      </h2>
      <div className="space-y-2">
        <label className="block text-sm font-semibold" htmlFor="task-title">
          Título
        </label>
        <input
          className="w-full rounded-lg border border-primary/15 bg-white px-4 py-3 outline-none transition focus:border-highlight focus:ring-2 focus:ring-highlight/20"
          id="task-title"
          type="text"
          placeholder="Titulo"
          {...register("title", {
            required: "El titulo de la tarea es obligatorio",
            minLength: { value: 3, message: "Mínimo 3 caracteres" },
          })}
        />
        {errors.title && (
          <p className="text-sm text-highlight">{errors.title.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <label className="block text-sm font-semibold" htmlFor="task-date">
          Fecha
        </label>
        <input
          className="w-full rounded-lg border border-primary/15 bg-white px-4 py-3 outline-none transition focus:border-highlight focus:ring-2 focus:ring-highlight/20"
          id="task-date"
          type="date"
          {...register("date", {
            required: "la fecha es obligatoria",
          })}
        />
        {errors.date && (
          <p className="text-sm text-highlight">{errors.date.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <label className="block text-sm font-semibold" htmlFor="task-status">
          Estado
        </label>
        <select
          className="w-full rounded-lg border border-primary/15 bg-white px-4 py-3 outline-none focus:border-highlight focus:ring-2 focus:ring-highlight/20"
          id="task-status"
          {...register("status")}>
          <option value="pending">Pendiente</option>
          <option value="completed">Completada</option>
        </select>
      </div>
      <button
        className="w-full rounded-lg bg-highlight px-4 py-3 font-semibold text-white transition-colors hover:bg-highlight/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
        type="submit">
        {taskToEdit ? "Guardar los cambios" : "Crear tarea"}
      </button>
      {taskToEdit && (
        <button
          className="w-full rounded-lg border border-primary/15 px-4 py-3 font-semibold transition-colors hover:bg-primary/5"
          type="button"
          onClick={handleCancel}>
          Cancelar edición
        </button>
      )}
    </form>
  );
});

export default TaskForm;
