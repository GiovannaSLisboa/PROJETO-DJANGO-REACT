// frontend/src/pages/admin/Card_Eventos.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Card_Eventos({ eventos = [], setEventos, selecionarEvento }) {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const [novoEvento, setNovoEvento] = useState({
    titulo: "",
    descricao: "",
    preco_base: 0,
    data_evento: "",
  });

  async function criarEvento(e) {
    e.preventDefault();

    const response = await fetch("http://localhost:8000/api/eventos/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoEvento),
    });

    if (response.ok) {
      const criado = await response.json();
      setEventos([...eventos, criado]);
      setShowModal(false);
    } else {
      const erro = await response.json().catch(() => ({}));
      console.error("Erro ao criar evento:", erro);
      alert("Erro ao criar evento:\n" + JSON.stringify(erro, null, 2));
    }
  }


  async function excluirEvento(id) {
    if (!window.confirm("Excluir evento?")) return;

    const response = await fetch(`http://localhost:8000/api/eventos/${id}/`, {
      method: "DELETE",
    });

    if (response.ok) {
      setEventos(eventos.filter((e) => e.id !== id));
    }
  }

  return (
    <div className="card shadow h-100">
      <div className="card-body">
        <button
          className="btn btn-outline-primary w-100 mb-3"
          onClick={() => navigate("/admin/eventos")}
        >
          📂 Abrir página completa
        </button>

        <h4 className="card-title">🎟️ Eventos</h4>
        <p className="text-muted">Gerencie todos os eventos.</p>

        <button
          className="btn btn-primary w-100 mb-3"
          onClick={() => setShowModal(true)}
        >
          <i className="bi bi-plus-circle me-2"></i> Criar Evento
        </button>

        <hr />

        <h6 className="fw-bold">Eventos cadastrados:</h6>

        {eventos.length === 0 ? (
          <p className="text-muted">Nenhum evento ainda.</p>
        ) : (
          <ul className="list-group small">
            {eventos.map((ev) => (
              <li
                className="list-group-item d-flex justify-content-between align-items-center"
                key={ev.id}
              >
                <span>{ev.titulo}</span>

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => selecionarEvento && selecionarEvento(ev)}
                  >
                    <i className="bi bi-ticket-detailed"></i>
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => excluirEvento(ev.id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h5>Criar Evento</h5>

              <form onSubmit={criarEvento}>
                <input
                  className="form-control my-2"
                  placeholder="Título"
                  value={novoEvento.titulo}
                  onChange={(e) =>
                    setNovoEvento({ ...novoEvento, titulo: e.target.value })
                  }
                />

                <textarea
                  className="form-control my-2"
                  placeholder="Descrição"
                  value={novoEvento.descricao}
                  onChange={(e) =>
                    setNovoEvento({ ...novoEvento, descricao: e.target.value })
                  }
                />

                <input
                  type="number"
                  className="form-control my-2"
                  placeholder="Preço base"
                  value={novoEvento.preco_base}
                  onChange={(e) =>
                    setNovoEvento({ ...novoEvento, preco_base: e.target.value })
                  }
                />

                <input
                  type="datetime-local"
                  className="form-control my-2"
                  onChange={(e) =>
                    setNovoEvento({ ...novoEvento, data_evento: e.target.value })
                  }
                />

                <div className="d-flex justify-content-end mt-3">
                  <button
                    className="btn btn-secondary me-2"
                    onClick={() => setShowModal(false)}
                    type="button"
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

/* PÁGINA INTERNA */
export function Card_Eventos_Pagina() {
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/eventos/")
      .then((res) => res.json())
      .then((data) => setEventos(data));
  }, []);

  return (
    <div className="container py-4">
      <h2 className="mb-3">Gerenciar Eventos</h2>
      <Card_Eventos eventos={eventos} setEventos={setEventos} />
    </div>
  );
}
