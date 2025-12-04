import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout_Comum";
import AdminLayout from "./layouts/Layout_Admin";

import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Listar_Eventos from "./pages/Eventos/Listar_Eventos";
import Detalhes_Eventos from "./pages/Eventos/Detalhes_Eventos";

import AdminDashboard from "./pages/admin/Admin_Dashboard";
import { Card_Eventos_Pagina } from "./pages/admin/Card_Eventos";
import { Card_Ingressos_Pagina } from "./pages/admin/Card_Ingressos";
import { Card_Compras_Pagina } from "./pages/admin/Card_Compras";
import { Card_Locais_Pagina } from "./pages/admin/Card_Locais";
import { Card_Categorias_Pagina } from "./pages/admin/Card_Categorias";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Login />} />
          <Route path="login" element={<Login />} />
          <Route path="cadastro" element={<Cadastro />} />
          <Route path="eventos" element={<Listar_Eventos />} />
          <Route path="eventos/:id" element={<Detalhes_Eventos />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="eventos" element={<Card_Eventos_Pagina />} />
          <Route path="ingressos" element={<Card_Ingressos_Pagina />} />
          <Route path="compras" element={<Card_Compras_Pagina />} />
          <Route path="locais" element={<Card_Locais_Pagina />} />
          <Route path="categorias" element={<Card_Categorias_Pagina />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
