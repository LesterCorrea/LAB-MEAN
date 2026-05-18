import express from "express";
import cors from "cors";
import conectarDB from "./config/db.js";

import categoriaRoutes from "./routes/categoriaRoutes.js";
import productoRoutes from "./routes/productoRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Conectar DB
conectarDB();

// Rutas
app.use("/api/categorias", categoriaRoutes);
app.use("/api/productos", productoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});