import { useEffect, useState } from "react";
import "./CrudCategorias.css"; // Reaproveitando o mesmo CSS

const API_CATEGORIAS = "http://localhost:4000/api/categorias";

export default function CrudCategorias() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nome: "",
    descricao: "",
  });

  const emEdicao = form.id !== null;

  useEffect(() => {
    async function carregarCategorias() {
      const res = await fetch(API_CATEGORIAS, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      const dados = await res.json();
      setLista(dados || []);
    }

    carregarCategorias();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({ id: null, nome: "", descricao: "" });
  }

  async function criarCategoria() {
    const res = await fetch(API_CATEGORIAS, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
      body: JSON.stringify({
        nome: form.nome,
        descricao: form.descricao,
      }),
    });

    const nova = await res.json();
    setLista((antiga) => [nova, ...antiga]);
    limparForm();
  }

  async function atualizarCategoria() {
    const res = await fetch(`${API_CATEGORIAS}/${form.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
      body: JSON.stringify({
        nome: form.nome,
        descricao: form.descricao,
      }),
    });

    const atualizada = await res.json();

    setLista((itens) =>
      itens.map((c) => (c.id === atualizada.id ? atualizada : c))
    );
    limparForm();
  }

  async function removerCategoria(id) {
    const confirmar = window.confirm("Deseja realmente excluir esta categoria?");
    if (!confirmar) return;

    await fetch(`${API_CATEGORIAS}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    });

    setLista((itens) => itens.filter((c) => c.id !== id));
  }

  function iniciarEdicao(cat) {
    setForm(cat);
  }

  function onSubmit(e) {
    e.preventDefault();
    if (emEdicao) atualizarCategoria();
    else criarCategoria();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Categorias</h2>
      <p className="crud__subtitle">CRUD simples de categorias consumindo API.</p>

      {/* FORMULÁRIO */}
      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label className="label">Nome</label>
            <input
              className="input"
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex.: Comédia, Drama..."
              required
            />
          </div>

          <div className="form-field">
            <label className="label">Descrição</label>
            <input
              className="input"
              type="text"
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              placeholder="Descrição da categoria"
            />
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {emEdicao ? "Atualizar" : "Adicionar"}
          </button>
          <button type="button" onClick={limparForm} className="btn btn-ghost">
            Limpar
          </button>
        </div>
      </form>

      {/* LISTA */}
      <table className="table">
        <thead>
          <tr>
            <th className="th">Nome</th>
            <th className="th">Descrição</th>
            <th className="th">Ações</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td className="td" colSpan={3}>
                — Nenhuma categoria cadastrada —
              </td>
            </tr>
          ) : (
            lista.map((c) => (
              <tr key={c.id}>
                <td className="td">{c.nome}</td>
                <td className="td">{c.descricao}</td>
                <td className="td">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(c)}>
                      Editar
                    </button>
                    <button className="btn btn-small" onClick={() => removerCategoria(c.id)}>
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
