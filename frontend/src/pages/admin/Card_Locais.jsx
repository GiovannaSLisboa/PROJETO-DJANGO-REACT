// frontend/src/pages/admin/Card_Locais.jsx
import React, { useState, useEffect } from "react";

export default function Card_Locais({ locais = [], setLocais }) {
  const [showModal, setShowModal] = useState(false);

  const [novoLocal, setNovoLocal] = useState({
    nome: "",
    capacidade: 0,
    endereco: "",
  });

  async function criarLocal(e) {
    e.preventDefault();

    const response = await fetch("http://localhost:8000/api/locais/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoLocal),
    });

    if (response.ok) {
      const criado = await response.json();
      setLocais([...locais, criado]);
      setShowModal(false);
      setNovoLocal({ nome: "", capacidade: 0, endereco: "" });
    } else {
      const erro = await response.json().catch(() => ({}));
      console.error("Erro ao criar local:", erro);
      alert("Erro ao criar local:\n" + JSON.stringify(erro, null, 2));
    }
  }

  async function excluirLocal(id) {
    if (!window.confirm("Excluir local?")) return;

    const response = await fetch(`http://localhost:8000/api/locais/${id}/`, {
      method: "DELETE",
    });

    if (response.ok) {
      setLocais(locais.filter((l) => l.id !== id));
    }
  }

  return (
    <div className="card shadow h-100">
      <div className="card-body">
        <h4 className="card-title">📍 Locais</h4>
        <p className="text-muted">Gerencie todos os locais de eventos.</p>

        <button
          className="btn btn-primary w-100 mb-3"
          onClick={() => setShowModal(true)}
        >
          <i className="bi bi-plus-circle me-2"></i> Criar Local
        </button>

        <hr />

        <h6 className="fw-bold">Locais cadastrados:</h6>

        {locais.length === 0 ? (
          <p className="text-muted">Nenhum local ainda.</p>
        ) : (
          <ul className="list-group small">
            {locais.map((l) => (
              <li
                key={l.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{l.nome}</strong>
                  <div className="text-muted">
                    Capacidade: {l.capacidade} • {l.endereco}
                  </div>
                </div>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => excluirLocal(l.id)}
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
              <h5>Criar Local</h5>

              <form onSubmit={criarLocal}>
                <input
                  className="form-control my-2"
                  placeholder="Nome do local"
                  value={novoLocal.nome}
                  onChange={(e) =>
                    setNovoLocal({ ...novoLocal, nome: e.target.value })
                  }
                />

                <input
                  type="number"
                  className="form-control my-2"
                  placeholder="Capacidade"
                  value={novoLocal.capacidade}
                  onChange={(e) =>
                    setNovoLocal({
                      ...novoLocal,
                      capacidade: Number(e.target.value),
                    })
                  }
                />

                <input
                  className="form-control my-2"
                  placeholder="Endereço"
                  value={novoLocal.endereco}
                  onChange={(e) =>
                    setNovoLocal({ ...novoLocal, endereco: e.target.value })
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

// Página interna: /admin/locais
export function Card_Locais_Pagina() {
  const [locais, setLocais] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/locais/")
      .then((res) => res.json())
      .then((data) => setLocais(data));
  }, []);

  return (
    <div className="container py-4">
      <h2 className="mb-3">Gerenciar Locais</h2>
      <Card_Locais locais={locais} setLocais={setLocais} />
    </div>
  );
}
