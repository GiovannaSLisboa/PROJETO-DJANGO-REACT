// frontend/src/pages/admin/Card_Categorias.jsx
import React, { useState, useEffect } from "react";

export default function Card_Categorias({ categorias = [], setCategorias }) {
  const [showModal, setShowModal] = useState(false);

  const [novaCategoria, setNovaCategoria] = useState({
    nome: "",
    descricao: "",
  });

  async function criarCategoria(e) {
    e.preventDefault();

    const response = await fetch("http://localhost:8000/api/categorias/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novaCategoria),
    });

    if (response.ok) {
      const criado = await response.json();
      setCategorias([...categorias, criado]);
      setShowModal(false);
      setNovaCategoria({ nome: "", descricao: "" });
    } else {
      const erro = await response.json().catch(() => ({}));
      console.error("Erro ao criar categoria:", erro);
      alert("Erro ao criar categoria:\n" + JSON.stringify(erro, null, 2));
    }
  }

  async function excluirCategoria(id) {
    if (!window.confirm("Excluir categoria?")) return;

    const response = await fetch(
      `http://localhost:8000/api/categorias/${id}/`,
      { method: "DELETE" }
    );

    if (response.ok) {
      setCategorias(categorias.filter((c) => c.id !== id));
    }
  }

  return (
    <div className="card shadow h-100">
      <div className="card-body">
        <h4 className="card-title">🏷️ Categorias</h4>
        <p className="text-muted">Gerencie as categorias de eventos.</p>

        <button
          className="btn btn-primary w-100 mb-3"
          onClick={() => setShowModal(true)}
        >
          <i className="bi bi-plus-circle me-2"></i> Criar Categoria
        </button>

        <hr />

        <h6 className="fw-bold">Categorias cadastradas:</h6>

        {categorias.length === 0 ? (
          <p className="text-muted">Nenhuma categoria ainda.</p>
        ) : (
          <ul className="list-group small">
            {categorias.map((c) => (
              <li
                key={c.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{c.nome}</strong>
                  {c.descricao && (
                    <div className="text-muted">{c.descricao}</div>
                  )}
                </div>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => excluirCategoria(c.id)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h5>Criar Categoria</h5>

              <form onSubmit={criarCategoria}>
                <input
                  className="form-control my-2"
                  placeholder="Nome da categoria"
                  value={novaCategoria.nome}
                  onChange={(e) =>
                    setNovaCategoria({
                      ...novaCategoria,
                      nome: e.target.value,
                    })
                  }
                />

                <textarea
                  className="form-control my-2"
                  placeholder="Descrição (opcional)"
                  value={novaCategoria.descricao}
                  onChange={(e) =>
                    setNovaCategoria({
                      ...novaCategoria,
                      descricao: e.target.value,
                    })
                  }
                />

                <div className="d-flex justify-content-end mt-3">
                  <button
                    className="btn btn-secondary me-2"
                    type="button"
                    onClick={() => setShowModal(false)}
                  >
                    Cancelar
                  </button>
                  <button className="btn btn-success" type="submit">
                    Salvar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Página interna: /admin/categorias
export function Card_Categorias_Pagina() {
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/categorias/")
      .then((res) => res.json())
      .then((data) => setCategorias(data));
  }, []);

  return (
    <div className="container py-4">
      <h2 className="mb-3">Gerenciar Categorias</h2>
      <Card_Categorias categorias={categorias} setCategorias={setCategorias} />
    </div>
  );
}
