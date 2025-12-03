import { Outlet, Link } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div style={{ display: "flex" }}>
      <aside style={{
        width: "220px",
        background: "#222",
        color: "#fff",
        height: "100vh",
        padding: "20px"
      }}>
        <h3>Admin</h3>
        <nav style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "20px" }}>
          <Link to="/admin" style={{ color: "#fff" }}>Dashboard</Link>
          <Link to="/admin/eventos" style={{ color: "#fff" }}>Gerenciar Eventos</Link>
          <Link to="/admin/ingressos" style={{ color: "#fff" }}>Gerenciar Ingressos</Link>
          <Link to="/admin/compras" style={{ color: "#fff" }}>Gerenciar Compras</Link>
        </nav>
      </aside>

      <main style={{ padding: "20px", flexGrow: 1 }}>
        <Outlet />
      </main>
    </div>
  );
}
