import React, { useEffect, useState } from "react";
import Card_Eventos from "./Card_Eventos";
import Card_Ingressos from "./Card_Ingressos";
import Card_Compras from "./Card_Compras";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function AdminDashboard() {
  const [eventos, setEventos] = useState([]);
  const [ingressos, setIngressos] = useState([]);
  const [compras, setCompras] = useState([]);

  // Carregar dados da API
  useEffect(() => {
    fetch("http://localhost:8000/api/eventos/")
      .then(res => res.json())
      .then(data => setEventos(data));
  }, []);

  return (
    <>
      {/* navbar */}
      <nav className="navbar navbar-dark bg-dark shadow-sm px-3">
        <Link className="navbar-brand" to="/admin">
          <i className="bi bi-kanban me-2"></i> Painel Administrativo
        </Link>
      </nav>

      <div className="container my-4">
        <h2 className="mb-4">Gerenciamento Geral</h2>

        <div className="row g-4">

          {/* CARD: Eventos */}
          <div className="col-12 col-lg-4">
            <Card_Eventos eventos={eventos} setEventos={setEventos} />
          </div>

          {/* CARD: Ingressos (só aparece se já existem eventos) */}
          {eventos.length > 0 && (
            <div className="col-12 col-lg-4">
              <Card_Ingressos />
            </div>
          )}

          {/* CARD: Compras (libera depois de eventos existirem) */}
          {eventos.length > 0 && (
            <div className="col-12 col-lg-4">
              <Card_Compras />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
