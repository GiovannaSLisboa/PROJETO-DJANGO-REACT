// frontend/src/layouts/Layout_Comum.jsx
import { Outlet, Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/theme.css";

export default function Layout() {
  const navigate = useNavigate();

  function handleLogout() {
    // Limpa qualquer coisa que você estiver usando pra identificar login
    localStorage.removeItem("userType");
    localStorage.removeItem("token"); // se tiver

    // Volta para a página de login
    navigate("/login");
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Meus Eventos
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item ms-2">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-light"
                  onClick={handleLogout}
                >
                  Sair / Logoff
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="container my-5">
        <Outlet />
      </main>

      <footer className="bg-light py-3 mt-5 border-top">
        <div className="container text-center">
          <p className="mb-0 text-muted small">&copy; 2025 Meus Eventos.</p>
        </div>
      </footer>
    </>
  );
}
