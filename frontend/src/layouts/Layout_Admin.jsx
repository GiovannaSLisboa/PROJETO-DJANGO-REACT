// frontend/src/layouts/Layout_Admin.jsx
import { Outlet, Link, useNavigate } from "react-router-dom";
import "../styles/theme.css";

export default function AdminLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    // se você estiver guardando algo no localStorage, limpe aqui
    localStorage.removeItem("userType");
    localStorage.removeItem("token"); // se existir

    navigate("/login"); // volta para a tela de login
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <h3>TICKET ONE • ADMIN</h3>

        <nav className="admin-nav">
          <Link to="/admin" className="admin-link">
            Dashboard
          </Link>
          <Link to="/admin/eventos" className="admin-link">
            Gerenciar Eventos
          </Link>
          <Link to="/admin/ingressos" className="admin-link">
            Gerenciar Ingressos
          </Link>
          <Link to="/admin/compras" className="admin-link">
            Gerenciar Compras
          </Link>
          <Link to="/admin/locais" className="admin-link">
            Gerenciar Locais
          </Link>
          <Link to="/admin/categorias" className="admin-link">
            Gerenciar Categorias
          </Link>

          {/* BOTÃO DE LOGOFF */}
          <button
            type="button"
            className="admin-link admin-link-logout"
            onClick={handleLogout}
          >
            Sair / Logoff
          </button>
        </nav>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
