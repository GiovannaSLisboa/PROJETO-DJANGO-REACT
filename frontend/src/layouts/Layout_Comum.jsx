import { Outlet, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Layout() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <Link className="navbar-brand" to="/">Meus Eventos</Link>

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

              <li className="nav-item">
                <a className="nav-link" href="/admin/">Admin</a>
              </li>

              <li className="nav-item">
                <Link className="nav-link active" to="/login">Login</Link>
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

/* import { Outlet, Link } from "react-router-dom";

export default function MainLayout() {
  return (
    <div>
      <header style={{ padding: "15px", background: "#eee" }}>
        <nav style={{ display: "flex", gap: "20px" }}>
          <Link to="/">Home</Link>
          <Link to="/eventos">Eventos</Link>
          <Link to="/login">Login</Link>
          <Link to="/cadastro">Cadastro</Link>
        </nav>
      </header>

      <main style={{ padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  );
}
*/