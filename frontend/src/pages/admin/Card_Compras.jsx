// frontend/src/pages/admin/Card_Compras.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Card_Compras() {
  const navigate = useNavigate();
  const [compras, setCompras] = useState([]);

  useEffect(() => {
    carregarCompras();
  }, []);

  async function carregarCompras() {
    const res = await fetch("http://localhost:8000/api/compras/");
    const data = await res.json();
    setCompras(data);
  }

  return (
    <div className="card shadow h-100">
      <div className="card-body">
        <button
          className="btn btn-outline-primary w-100 mb-3"
          onClick={() => navigate("/admin/compras")}
        >
          📂 Abrir página completa
        </button>

        <h4 className="card-title">💰 Compras</h4>
        <p className="text-muted">Histórico de compras.</p>

        <hr />

        <ul className="list-group">
          {compras.map((c) => (
            <li key={c.id} className="list-group-item">
              <strong>{c.ingresso_tipo}</strong> — {c.usuario_nome}
              <br />
              Qtd: {c.quantidade} | Total: R$ {c.valor_total}
              <br />
              <small className="text-muted">Status: {c.status}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* PÁGINA INTERNA */
export function Card_Compras_Pagina() {
  return (
    <div className="container py-4">
      <h2 className="mb-3">Histórico de Compras</h2>
      <Card_Compras />
    </div>
  );
}
