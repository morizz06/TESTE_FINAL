// /routes/filmes.routes.js

import { Router } from "express";
import { criarFilme, listarFilmes, atualizarFilme, deletarFilme  } from "../controllers/filmes.controller.js";
import { auth } from "../controllers/usuarios.controller.js"; // supondo que o auth está aí

const router = Router();

router.post("/filmes", auth, criarFilme);
router.get("/filmes", auth, listarFilmes);
router.put("/filmes/:id", auth, atualizarFilme);   // NOVO
router.delete("/filmes/:id", auth, deletarFilme);  // NOVO

export default router;
