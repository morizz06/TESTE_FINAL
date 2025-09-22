import { pool } from "../db.js";

// POST /api/categorias
export async function criarCategoria(req, res) {
  try {
    const { nome, descricao } = req.body;
    if (!nome) {
      return res.status(400).json({ message: "Nome da categoria é obrigatório." });
    }

    const [r] = await pool.query(
      "INSERT INTO categorias (nome, descricao) VALUES (?, ?)",
      [nome, descricao]
    );

    res.status(201).json({ id: r.insertId, nome, descricao });
  } catch (e) {
    console.error("criarCategoria:", e);
    res.status(500).json({ message: "Erro ao criar categoria." });
  }
}

// GET /api/categorias
export async function listarCategorias(_req, res) {
  try {
    const [rows] = await pool.query("SELECT id, nome, descricao FROM categorias ORDER BY nome");
    res.json(rows);
  } catch (e) {
    console.error("listarCategorias:", e);
    res.status(500).json({ message: "Erro ao listar categorias." });
  }
}

// PUT /api/categorias/:id
export async function atualizarCategoria(req, res) {
  try {
    const { id } = req.params;
    const { nome, descricao } = req.body;

    if (!nome) {
      return res.status(400).json({ message: "Nome da categoria é obrigatório." });
    }

    const [r] = await pool.query(
      "UPDATE categorias SET nome = ?, descricao = ? WHERE id = ?",
      [nome, descricao, id]
    );

    if (r.affectedRows === 0) {
      return res.status(404).json({ message: "Categoria não encontrada." });
    }

    res.json({ id: Number(id), nome, descricao });
  } catch (e) {
    console.error("atualizarCategoria:", e);
    res.status(500).json({ message: "Erro ao atualizar categoria." });
  }
}

// DELETE /api/categorias/:id
export async function deletarCategoria(req, res) {
  try {
    const { id } = req.params;

    const [r] = await pool.query("DELETE FROM categorias WHERE id = ?", [id]);

    if (r.affectedRows === 0) {
      return res.status(404).json({ message: "Categoria não encontrada." });
    }

    res.status(204).send(); // Sem conteúdo
  } catch (e) {
    console.error("deletarCategoria:", e);
    res.status(500).json({ message: "Erro ao deletar categoria." });
  }
}
