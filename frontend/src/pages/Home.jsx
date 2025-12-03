import React, { useEffect, useState } from 'react';
import api from '../api/api';

export default function Home() {
  const [eventos, setEventos] = useState([]);
  useEffect(() => {
    api.get('eventos/')
      .then(res => setEventos(res.data))
      .catch(err => console.error(err));
  }, []);
  return (
    <div>
      <h1>Lista de Eventos</h1>
      <ul>
        {eventos.map(e => (
          <li key={e.id}>
            <a href={`/eventos/${e.id}`}>{e.nome} — {e.data}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
