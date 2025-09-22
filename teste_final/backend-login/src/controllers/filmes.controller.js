import { pool } from "../db.js";

// POST /api/filmes
export async function criarFilme(req, res) {
  try {
    const { titulo, descricao, ano_lancamento, id_categoria } = req.body;

    if (!titulo || !id_categoria) {
      return res.status(400).json({ message: "Título e categoria são obrigatórios." });
    }

    const [categoria] = await pool.query("SELECT id FROM categorias WHERE id = ? LIMIT 1", [id_categoria]);
    if (!categoria.length) {
      return res.status(400).json({ message: "Categoria inválida." });
    }

    const [r] = await pool.query(
      "INSERT INTO filmes (titulo, descricao, ano_lancamento, id_categoria) VALUES (?, ?, ?, ?)",
      [titulo, descricao, ano_lancamento, id_categoria]
    );

    res.status(201).json({ id: r.insertId, titulo, descricao, ano_lancamento, id_categoria });
  } catch (e) {
    console.error("criarFilme:", e);
    res.status(500).json({ message: "Erro interno ao cadastrar o filme." });
  }
}

// GET /api/filmes
export async function listarFilmes(_req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT f.id, f.titulo, f.descricao, f.ano_lancamento, 
              c.id AS id_categoria, c.nome AS categoria_nome 
         FROM filmes f
    LEFT JOIN categorias c ON f.id_categoria = c.id
     ORDER BY f.id DESC`
    );
    res.json(rows);
  } catch (e) {
    console.error("listarFilmes:", e);
    res.status(500).json({ message: "Erro ao listar os filmes." });
  }
}

// PUT /api/filmes/:id
export async function atualizarFilme(req, res) {
  try {
    const { id } = req.params;
    const { titulo, descricao, ano_lancamento, id_categoria } = req.body;

    if (!titulo || !id_categoria) {
      return res.status(400).json({ message: "Título e categoria são obrigatórios." });
    }

    const [categoria] = await pool.query("SELECT id FROM categorias WHERE id = ? LIMIT 1", [id_categoria]);
    if (!categoria.length) {
      return res.status(400).json({ message: "Categoria inválida." });
    }

    const [r] = await pool.query(
      `UPDATE filmes 
          SET titulo = ?, descricao = ?, ano_lancamento = ?, id_categoria = ? 
        WHERE id = ?`,
      [titulo, descricao, ano_lancamento, id_categoria, id]
    );

    if (r.affectedRows === 0) {
      return res.status(404).json({ message: "Filme não encontrado." });
    }

    res.json({ id: Number(id), titulo, descricao, ano_lancamento, id_categoria });
  } catch (e) {
    console.error("atualizarFilme:", e);
    res.status(500).json({ message: "Erro ao atualizar o filme." });
  }
}

// DELETE /api/filmes/:id
export async function deletarFilme(req, res) {
  try {
    const { id } = req.params;

    const [r] = await pool.query("DELETE FROM filmes WHERE id = ?", [id]);

    if (r.affectedRows === 0) {
      return res.status(404).json({ message: "Filme não encontrado." });
    }

    res.status(204).send(); // Sem conteúdo
  } catch (e) {
    console.error("deletarFilme:", e);
    res.status(500).json({ message: "Erro ao deletar o filme." });
  }
}
