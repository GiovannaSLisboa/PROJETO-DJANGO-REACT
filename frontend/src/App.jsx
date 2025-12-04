import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout_Comum";
import AdminLayout from "./layouts/Layout_Admin";

import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Listar_Eventos from "./pages/Eventos/Listar_Eventos";
import Detalhes_Eventos from "./pages/Eventos/Detalhes_Eventos";

// ⬇️ caminhos novos, batendo com a pasta pages/admin
import AdminDashboard from "./pages/admin/Admin_Dashboard";
import { Card_Eventos_Pagina } from "./pages/admin/Card_Eventos";
import { Card_Ingressos_Pagina } from "./pages/admin/Card_Ingressos";
import { Card_Compras_Pagina } from "./pages/admin/Card_Compras";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas públicas com layout comum */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Login />} />
          <Route path="login" element={<Login />} />
          <Route path="cadastro" element={<Cadastro />} />
          <Route path="eventos" element={<Listar_Eventos />} />
          <Route path="eventos/:id" element={<Detalhes_Eventos />} />
        </Route>

        {/* Rotas do admin usando AdminLayout + Outlet */}
        <Route path="/admin" element={<AdminLayout />}>
          {/* /admin → seu dashboard */}
          <Route index element={<AdminDashboard />} />

          {/* /admin/eventos → página completa de eventos */}
          <Route path="eventos" element={<Card_Eventos_Pagina />} />

          {/* /admin/ingressos → página completa de ingressos */}
          <Route path="ingressos" element={<Card_Ingressos_Pagina />} />

          {/* /admin/compras → página completa de compras */}
          <Route path="compras" element={<Card_Compras_Pagina />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
