import express from "express";
import cors from "cors";
import router from "./utils/rutas.js";

const app = express();
const PORT = 3130;

app.use(cors());
app.use(express.json());
app.use("/", router);

// Si no se encuentra una ruta
app.use((req, res) => {
  res
    .status(404)
    .json({ message: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
});

// Inicializacion de server
app.listen(PORT, () => {
  
});
