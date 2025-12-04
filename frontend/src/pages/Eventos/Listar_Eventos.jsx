import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:8000/api/eventos/";

export default function Listar_Eventos() {
  const [eventos, setEventos] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  // Função que chama a API
  const carregarEventos = (filtro = "") => {
    setLoading(true);

    fetch(`${API_URL}?search=${filtro}`)
      .then(res => {
        if (!res.ok) throw new Error("Erro ao buscar eventos");
        return res.json();
      })
      .then(data => {
        setEventos(data);
        setErro(null);
      })
      .catch(err => {
        console.error(err);
        setErro("Não foi possível carregar os eventos.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    carregarEventos();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    carregarEventos(query);
  };
  useEffect(() => {
  carregarEventos();
}, []);

useEffect(() => {
  console.log(eventos);
}, [eventos]);

  return (
     <div>
    <div className="d-flex justify-content-between align-items-center mb-3">
      <div>
        <h1 className="page-title">Próximos Eventos</h1>
        <p className="page-subtitle">
          Encontre o melhor evento para hoje, amanhã ou quando quiser.
        </p>
      </div>
    </div>

      {/* FORMULÁRIO DE BUSCA */}
      <form className="mb-4 d-flex justify-content-center" onSubmit={handleSearch}>
        <input
          type="text"
          className="form-control w-50 me-2"
          placeholder="Buscar eventos..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button className="btn btn-primary">Buscar</button>
      </form>

      {/* LOADING */}
      {loading && <p className="text-center">Carregando eventos...</p>}

      {/* ERRO */}
      {erro && <p className="alert alert-danger text-center">{erro}</p>}

      {/* LISTA */}
      {!loading && eventos.length === 0 && !erro && (
        <p className="alert alert-warning text-center">
          Nenhum evento encontrado.
        </p>
      )}

      <div className="row">
        {eventos.map(evento => (
          <div key={evento.id} className="col-12 col-md-6 col-lg-4 mb-4">
            <div className="card shadow-sm h-100 border-0 rounded-4 overflow-hidden position-relative">

              {/* IMAGEM */}
              {evento.imagem ? (
                <img
                  src={evento.imagem}
                  className="card-img-top"
                  alt={evento.titulo}
                  style={{ height: "220px", objectFit: "cover" }}
                />
              ) : (
                <div
                  className="bg-light text-center py-5"
                  style={{ height: "220px" }}
                >
                  <p className="text-muted">Sem Imagem</p>
                </div>
              )}

              <div className="card-body d-flex flex-column p-4">
                <h5 className="card-title fw-bold text-dark">
                  {evento.titulo}
                </h5>

                <p className="card-text small mb-1">
                  <i className="bi bi-calendar"></i> {evento.data_evento}
                </p>

                <p className="card-text small text-muted mb-3">
                  <i className="bi bi-geo-alt"></i> {evento.local_nome || "Local não informado"}
                </p>

                <div className="mt-auto pt-2 border-top">
                  <span className="badge bg-success fs-6">
                    A partir de R$ {Number(evento.preco_base).toFixed(2)}
                  </span>

                  <Link
                    to={`/eventos/${evento.id}`}
                    className="btn btn-primary btn-sm float-end"
                  >
                    Ver Detalhes
                  </Link>
                </div>

                <span className="position-absolute top-0 start-0 badge bg-warning text-dark m-2 shadow">
                  Novo
                </span>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
