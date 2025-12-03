import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout_Comum from "./layouts/Layout_Comum";
import Layout_Admin from "./layouts/Layout_Admin";

// Páginas comuns
import Home from "./pages/Home";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";

import Listar_Eventos from "./pages/Eventos/Listar_Eventos";
import Detalhes_Eventos from "./pages/Eventos/Detalhes_Eventos";

// Admin
import Admin_Dashboard from "./pages/admin/Admin_Dashboard";

import { Card_Eventos_Pagina } from "./pages/admin/Card_Eventos";
import { Card_Ingressos_Pagina } from "./pages/admin/Card_Ingressos";
import { Card_Compras_Pagina } from "./pages/admin/Card_Compras";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* USUÁRIOS */}
        <Route element={<Layout_Comum />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />

          <Route path="/eventos" element={<Listar_Eventos />} />
          <Route path="/eventos/:id" element={<Detalhes_Eventos />} />
        </Route>

        {/* ADMIN */}
        <Route element={<Layout_Admin />}>
          <Route path="/admin" element={<Admin_Dashboard />} />
          <Route path="/admin/eventos" element={<Card_Eventos_Pagina />} />
          <Route path="/admin/ingressos" element={<Card_Ingressos_Pagina />} />
          <Route path="/admin/compras" element={<Card_Compras_Pagina />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
