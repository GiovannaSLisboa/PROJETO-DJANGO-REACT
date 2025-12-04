// frontend/src/pages/admin/Card_Eventos.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Card_Eventos({ eventos = [], setEventos, selecionarEvento }) {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [locais, setLocais] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [imagem, setImagem] = useState(null);
  const [novoEvento, setNovoEvento] = useState({
    titulo: "",
    descricao: "",
    preco_base: 0,
    data_evento: "",
    local: 1,      
    categoria: 1, 
    organizador: 1, 
  });

  useEffect(() => {
    fetch("http://localhost:8000/api/locais/")
      .then((res) => res.json())
      .then((data) => setLocais(data));

    fetch("http://localhost:8000/api/categorias/")
      .then((res) => res.json())
      .then((data) => setCategorias(data));
  }, []);

  async function criarEvento(e) {
    e.preventDefault();
    const formData = new FormData();
    formData.append("titulo", novoEvento.titulo);
    formData.append("descricao", novoEvento.descricao);
    formData.append("preco_base", novoEvento.preco_base);
    formData.append("data_evento", novoEvento.data_evento);
    formData.append("local", novoEvento.local);
    formData.append("categoria", novoEvento.categoria);
    formData.append("organizador", novoEvento.organizador);
    if (imagem) {
      formData.append("imagem", imagem);
    }
    const response = await fetch("http://localhost:8000/api/eventos/", {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      const criado = await response.json();
      setEventos([...eventos, criado]);
      setShowModal(false);
      setNovoEvento({
        titulo: "",
        descricao: "",
        preco_base: 0,
        data_evento: "",
        local: "",
        categoria: "",
        organizador: 1,
      });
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
                    setNovoEvento({
                      ...novoEvento,
                      preco_base: e.target.value,
                    })
                  }
                />

                <input
                  type="datetime-local"
                  className="form-control my-2"
                  onChange={(e) =>
                    setNovoEvento({
                      ...novoEvento,
                      data_evento: e.target.value,
                    })
                  }
                />

                <select
                  className="form-control my-2"
                  value={novoEvento.local}
                  onChange={(e) =>
                    setNovoEvento({
                      ...novoEvento,
                      local: Number(e.target.value),
                    })
                  }
                >
                  <option value="">Selecione um local</option>
                  {locais.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.nome}
                    </option>
                  ))}
                </select>

                <select
                  className="form-control my-2"
                  value={novoEvento.categoria}
                  onChange={(e) =>
                    setNovoEvento({
                      ...novoEvento,
                      categoria: Number(e.target.value),
                    })
                  }
                >
                  <option value="">Selecione uma categoria</option>
                  {categorias.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome}
                    </option>
                  ))}
                </select>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control my-2"
                  onChange={(e) => setImagem(e.target.files[0])}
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
