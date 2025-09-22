// /routes/categorias.routes.js

import { Router } from "express";
import { criarCategoria, listarCategorias, atualizarCategoria, deletarCategoria } from "../controllers/categorias.controller.js";
import { auth } from "../controllers/usuarios.controller.js"; // se o auth estiver lá

const router = Router();

router.post("/categorias", auth, criarCategoria);
router.get("/categorias", auth, listarCategorias);
router.put("/categorias/:id", auth, atualizarCategoria);   // NOVO
router.delete("/categorias/:id", auth, deletarCategoria);  // NOVO

export default router;
