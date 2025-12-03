import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/api';

export default function Evento() {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);
  useEffect(() => {
    api.get(`eventos/${id}/`)
      .then(res => setEvento(res.data))
      .catch(err => console.error(err));
  }, [id]);
  if (!evento) return <div>Carregando...</div>;
  return (
    <div>
      <h2>{evento.nome}</h2>
      <p>{evento.descricao}</p>
      <p>Local: {evento.local}</p>
      <p>Data: {evento.data}</p>
    </div>
  );
}
