// frontend/src/pages/admin/Card_Ingressos.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Card_Ingressos({ evento }) {
  const navigate = useNavigate();
  const [ingressos, setIngressos] = useState([]);

  const [novo, setNovo] = useState({
    tipo: "inteira",
    preco: "",
    quantidade_disponivel: "",
  });

  useEffect(() => {
    if (evento) carregarIngressos();
  }, [evento]);

  async function carregarIngressos() {
    const res = await fetch(
      `http://localhost:8000/api/eventos/${evento.id}/ingressos/`
    );
    const data = await res.json();
    setIngressos(data);
  }

  async function criarIngresso(e) {
    e.preventDefault();

    const res = await fetch(
      `http://localhost:8000/api/eventos/${evento.id}/add_ingresso/`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novo),
      }
    );

    if (res.ok) {
      setNovo({ tipo: "inteira", preco: "", quantidade_disponivel: "" });
      carregarIngressos();
    }
  }

  async function excluirIngresso(id) {
    if (!window.confirm("Excluir ingresso?")) return;

    const res = await fetch(`http://localhost:8000/api/ingressos/${id}/`, {
      method: "DELETE",
    });

    if (res.ok) carregarIngressos();
  }
  
  async function criarIngresso(e) {
  e.preventDefault();

  const res = await fetch(
    `http://localhost:8000/api/eventos/${evento.id}/add_ingresso/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novo),
    }
  );

  const data = await res.json().catch(() => ({}));
  console.log("Resposta criar ingresso:", res.status, data);

  if (res.ok) {
    setNovo({ tipo: "inteira", preco: "", quantidade_disponivel: "" });
    carregarIngressos();
  } else {
    alert(
      "Erro ao criar ingresso:\n" + JSON.stringify(data, null, 2)
    );
  }
}

  return (
    <div className="card shadow h-100">
      <div className="card-body">
        <button
          className="btn btn-outline-primary w-100 mb-3"
          onClick={() => navigate("/admin/ingressos")}
        >
          📂 Abrir página completa
        </button>

        <h4>🎫 Ingressos</h4>

        {!evento ? (
          <p className="text-muted">
            Selecione um evento para gerenciar ingressos.
          </p>
        ) : (
          <>
            <form onSubmit={criarIngresso} className="my-3">
              <select
                className="form-control mb-2"
                value={novo.tipo}
                onChange={(e) =>
                  setNovo({ ...novo, tipo: e.target.value })
                }
              >
                <option value="inteira">Inteira</option>
                <option value="meia">Meia</option>
                <option value="vip">VIP</option>
              </select>

              <input
                className="form-control mb-2"
                type="number"
                placeholder="Preço"
                value={novo.preco}
                onChange={(e) =>
                  setNovo({ ...novo, preco: e.target.value })
                }
              />

              <input
                className="form-control mb-2"
                type="number"
                placeholder="Quantidade disponível"
                value={novo.quantidade_disponivel}
                onChange={(e) =>
                  setNovo({ ...novo, quantidade_disponivel: e.target.value })
                }
              />

              <button className="btn btn-primary w-100" type="submit">
                Criar ingresso
              </button>
            </form>

            <hr />

            <ul className="list-group">
              {ingressos.map((i) => (
                <li
                  className="list-group-item d-flex justify-content-between align-items-center"
                  key={i.id}
                >
                  {i.tipo} — R$ {i.preco}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => excluirIngresso(i.id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

/* PÁGINA INTERNA */
export function Card_Ingressos_Pagina() {
  const [eventos, setEventos] = useState([]);
  const [eventoSelecionado, setEventoSelecionado] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/eventos/")
      .then((res) => res.json())
      .then((data) => setEventos(data));
  }, []);

  return (
    <div className="container py-4">
      <h2 className="mb-3">Gerenciar Ingressos</h2>

      <select
        className="form-control mb-3"
        value={eventoSelecionado?.id || ""}
        onChange={(e) => {
          const ev = eventos.find(
            (x) => x.id === Number(e.target.value)
          );
          setEventoSelecionado(ev || null);
        }}
      >
        <option value="">Selecione um evento</option>
        {eventos.map((ev) => (
          <option key={ev.id} value={ev.id}>
            {ev.titulo}
          </option>
        ))}
      </select>

      <Card_Ingressos evento={eventoSelecionado} />
    </div>
  );
}
