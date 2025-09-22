import { useEffect, useState } from "react";
import "./CrudFilmes.css"; // Reutilizando o mesmo CSS do projeto

const API_FILMES = "http://localhost:4000/api/filmes";
const API_CATEGORIAS = "http://localhost:4000/api/categorias";

export default function CrudFilmes() {
  const [filmes, setFilmes] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState({
    id: null,
    titulo: "",
    descricao: "",
    ano_lancamento: "",
    id_categoria: "",
  });

  const emEdicao = form.id !== null;

  // Carregar filmes e categorias
  useEffect(() => {
    async function carregarDados() {
      const [filmesRes, categoriasRes] = await Promise.all([
        fetch(API_FILMES, {
          headers: { Authorization: "Bearer " + localStorage.getItem("token") },
        }),
        fetch(API_CATEGORIAS, {
          headers: { Authorization: "Bearer " + localStorage.getItem("token") },
        }),
      ]);

      const [filmesData, categoriasData] = await Promise.all([
        filmesRes.json(),
        categoriasRes.json(),
      ]);

      setFilmes(filmesData || []);
      setCategorias(categoriasData || []);
    }

    carregarDados();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({
      id: null,
      titulo: "",
      descricao: "",
      ano_lancamento: "",
      id_categoria: "",
    });
  }

  async function criarFilme() {
    const res = await fetch(API_FILMES, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
      body: JSON.stringify({
        titulo: form.titulo,
        descricao: form.descricao,
        ano_lancamento: Number(form.ano_lancamento),
        id_categoria: Number(form.id_categoria),
      }),
    });

    const novo = await res.json();
    setFilmes((antigos) => [novo, ...antigos]);
    limparForm();
  }

  async function atualizarFilme() {
    const res = await fetch(`${API_FILMES}/${form.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
      body: JSON.stringify({
        titulo: form.titulo,
        descricao: form.descricao,
        ano_lancamento: Number(form.ano_lancamento),
        id_categoria: Number(form.id_categoria),
      }),
    });

    const atualizado = await res.json();

    setFilmes((itens) =>
      itens.map((f) => (f.id === atualizado.id ? atualizado : f))
    );
    limparForm();
  }

  async function removerFilme(id) {
    const confirmar = window.confirm("Deseja remover este filme?");
    if (!confirmar) return;

    await fetch(`${API_FILMES}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    });

    setFilmes((lista) => lista.filter((f) => f.id !== id));
  }

  function iniciarEdicao(filme) {
    setForm({
      id: filme.id,
      titulo: filme.titulo,
      descricao: filme.descricao,
      ano_lancamento: filme.ano_lancamento,
      id_categoria: filme.id_categoria,
    });
  }

  function onSubmit(e) {
    e.preventDefault();
    if (emEdicao) atualizarFilme();
    else criarFilme();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Filmes</h2>
      <p className="crud__subtitle">CRUD completo com categorias relacionadas.</p>

      {/* FORMULÁRIO */}
      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label className="label">Título</label>
            <input
              className="input"
              type="text"
              name="titulo"
              value={form.titulo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label className="label">Ano</label>
            <input
              className="input"
              type="number"
              name="ano_lancamento"
              value={form.ano_lancamento}
              onChange={handleChange}
              placeholder="2020"
            />
          </div>

          <div className="form-field">
            <label className="label">Categoria</label>
            <select
              className="input"
              name="id_categoria"
              value={form.id_categoria}
              onChange={handleChange}
              required
            >
              <option value="">Selecione...</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nome}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-field">
          <label className="label">Descrição</label>
          <textarea
            className="input"
            name="descricao"
            value={form.descricao}
            onChange={handleChange}
            placeholder="Sinopse do filme"
          />
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {emEdicao ? "Atualizar" : "Adicionar"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={limparForm}>
            Limpar
          </button>
        </div>
      </form>

      {/* LISTA DE FILMES */}
      <table className="table">
        <thead>
          <tr>
            <th className="th">Título</th>
            <th className="th">Ano</th>
            <th className="th">Categoria</th>
            <th className="th">Ações</th>
          </tr>
        </thead>
        <tbody>
          {filmes.length === 0 ? (
            <tr>
              <td className="td" colSpan={4}>
                — Nenhum filme cadastrado —
              </td>
            </tr>
          ) : (
            filmes.map((f) => (
              <tr key={f.id}>
                <td className="td">{f.titulo}</td>
                <td className="td">{f.ano_lancamento}</td>
                <td className="td">{f.categoria_nome}</td>
                <td className="td">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(f)}>
                      Editar
                    </button>
                    <button className="btn btn-small" onClick={() => removerFilme(f.id)}>
                      Remover
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
