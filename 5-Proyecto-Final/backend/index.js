require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");
const usersRoutes = require("./src/routes/user.routes");
const tasksRoutes = require("./src/routes/task.routes");

const server = express();

const PORT = process.env.PORT;

connectDB();

server.use(
  cors({
    origin: "URL DEL PORTAL",
  }),
);

server.use(express.json());

server.use("/api/users", usersRoutes);
server.use("/api/tasks", tasksRoutes);

server.use((req, res) => {
  return res.status(404).json({ message: "Ruta no encontrada" });
});

server.use((error, req, res, next) => {
  console.log(error);
  return res.status(500).json({ message: error.message });
});

server.listen(PORT, () => {
  console.log(`Servidor levantado en http://localhost:${PORT}`);
});
