import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_URL = "http://localhost:8000/api/eventos/";

export default function Detalhes_Eventos() {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    setLoading(true);

    fetch(`${API_URL}${id}/`)
      .then(res => {
        if (!res.ok) throw new Error("Evento não encontrado");
        return res.json();
      })
      .then(data => {
        setEvento(data);
        setErro(null);
      })
      .catch(err => {
        console.error(err);
        setErro("Não foi possível carregar os detalhes do evento.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-center mt-5">Carregando evento...</p>;

  if (erro)
    return (
      <p className="alert alert-danger text-center mt-5">
        {erro}
      </p>
    );

  if (!evento)
    return (
      <p className="alert alert-warning text-center mt-5">
        Evento não encontrado.
      </p>
    );

  const imagemUrl = evento.imagem
    ? `http://localhost:8000${evento.imagem}`
    : null;

  return (
    <>
      <div className="row">

        {/* CARD DO LADO ESQUERDO */}
        <div className="col-12 col-lg-4 mb-4">
          <div className="card shadow-sm">

            {imagemUrl ? (
              <img
                src={imagemUrl}
                className="card-img-top"
                alt={evento.titulo}
              />
            ) : (
              <div className="bg-light text-center py-5">
                <p className="text-muted">Sem Imagem de Capa</p>
              </div>
            )}

            <div className="card-body">
              <h5 className="card-title text-success">
                A partir de R$ {Number(evento.preco_base).toFixed(2)}
              </h5>

              <button
                className="btn btn-primary btn-lg w-100 mt-3"
                data-bs-toggle="modal"
                data-bs-target="#modalCompra"
              >
                Comprar Ingressos
              </button>
            </div>
          </div>

          {/* INFO RÁPIDAS */}
          <div className="mt-4 p-3 bg-light rounded">
            <h6 className="text-muted border-bottom pb-2">Informações Rápidas</h6>

            <p className="mb-1 small">
              <i className="bi bi-clock"></i> Data: {evento.data_evento}
            </p>

            <p className="mb-1 small">
              <i className="bi bi-geo-alt"></i> Local:{" "}
              {evento.local?.nome || "Não informado"}{" "}
              {evento.local?.endereco ? `(${evento.local.endereco})` : ""}
            </p>

            <p className="mb-0 small">
              <i className="bi bi-tag"></i> Categoria:{" "}
              {evento.categoria?.nome || "Não informado"}
            </p>
          </div>
        </div>

        {/* DESCRIÇÃO DO EVENTO */}
        <div className="col-12 col-lg-8">
          <h1 className="display-5 mb-3">{evento.titulo}</h1>
          <p className="lead text-muted">{evento.local?.nome}</p>

          <hr />

          <h3 className="mb-3 text-primary">Sobre o Evento</h3>
          <p>{evento.descricao || "Nenhuma descrição disponível."}</p>
        </div>
      </div>

      {/* MODAL DE COMPRA */}
      <div className="modal fade" id="modalCompra" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">
                Comprar Ingressos para {evento.titulo}
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <p className="text-muted small">
                Selecione o tipo e quantidade.
              </p>

              {evento.ingressos?.length ? (
                evento.ingressos.map(ing => (
                  <div key={ing.id} className="p-3 mb-2 border rounded">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <strong className="text-primary">{ing.tipo}</strong>
                        <p className="mb-0 small">
                          R$ {Number(ing.preco).toFixed(2)}
                        </p>
                      </div>

                      {ing.quantidade_disponivel > 0 ? (
                        <button className="btn btn-success btn-sm">
                          Comprar
                        </button>
                      ) : (
                        <span className="badge bg-danger">Esgotado</span>
                      )}
                    </div>

                    <p className="mt-2 mb-0 small text-muted">
                      Estoque: {ing.quantidade_disponivel}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-center text-warning">
                  Nenhum ingresso disponível.
                </p>
              )}
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
