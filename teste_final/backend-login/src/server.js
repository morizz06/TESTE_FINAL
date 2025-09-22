// index.js ou app.js

import express from "express";
import cors from "cors";
import "dotenv/config";

import usuariosRoutes from "./routes/usuarios.routes.js";
import filmesRoutes from "./routes/filmes.routes.js";
import categoriasRoutes from "./routes/categorias.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", usuariosRoutes);
app.use("/api", filmesRoutes);
app.use("/api", categoriasRoutes);

app.get("/", (_req, res) => res.send("API ok"));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
