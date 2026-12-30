import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../context/auth";
import { getTasks, createTask, updateTask, deleteTask } from "../services/api";
import TaskForm from "../components/TaskForm";
import TaskFilters from "../components/TaskFilters";
import TaskList from "../components/TaskList";

const Dashboard = () => {
  const { token, user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [filters, setFilters] = useState({ status: "", data: "", sort: "" });

  const fetchTasks = useCallback(() => getTasks(token, filters), [token, filters]);

  const loadTasks = useCallback(async () => {
    const res = await fetchTasks();
    setTasks(res || []);
  }, [fetchTasks]);

  useEffect(() => {
    let isCurrent = true;
    fetchTasks().then((res) => {
      if (isCurrent) {
        setTasks(res || []);
      }
    });

    return () => {
      isCurrent = false;
    };
  }, [fetchTasks]);

  const handleSubmitTask = useCallback(
    async (formData) => {
      if (taskToEdit) {
        await updateTask(token, taskToEdit._id, formData);
        setTaskToEdit(null);
      } else {
        await createTask(token, formData);
      }
      loadTasks();
    },
    [token, taskToEdit, loadTasks],
  );

  const handleDeleteTask = useCallback(
    async (id) => {
      await deleteTask(token, id);
      loadTasks();
    },
    [token, loadTasks],
  );

  const clearTaskToEdit = useCallback(() => setTaskToEdit(null), []);

  return (
    <section className="space-y-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-widest text-highlight">
          Tu espacio
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Mis tareas
        </h1>
        <p className="mt-2 text-secondary/60">
          Hola{user?.username ? `, ${user.username}` : ""}. Vamos paso a paso.
        </p>
      </header>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="space-y-6">
          <TaskForm
            onSubmitTask={handleSubmitTask}
            taskToEdit={taskToEdit}
            clearTaskToEdit={clearTaskToEdit}
          />
          <TaskFilters filters={filters} setFilters={setFilters} />
        </div>
        <TaskList
          tasks={tasks}
          onEdit={setTaskToEdit}
          onDelete={handleDeleteTask}
        />
      </div>
    </section>
  );
};

export default Dashboard;
