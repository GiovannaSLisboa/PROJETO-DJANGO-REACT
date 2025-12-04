// frontend/src/pages/Login.jsx
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/login/style.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");

  const navigate = useNavigate();

 async function handleSubmit(e) {
  e.preventDefault();
  setErro("");

  try {
    const response = await axios.post("http://127.0.0.1:8000/api/login/", {
      username,
      password,
    });

    console.log("Login OK:", response.data);

    // 👇 se for admin, vai para layout/admin; senão, vai para lista de eventos
    if (response.data.is_admin) {
      navigate("/admin");
    } else {
      navigate("/eventos");
    }
  } catch (err) {
    console.error(err);

    if (err.response?.data?.detail) {
      setErro(err.response.data.detail);
    } else {
      setErro("Erro ao fazer login. Tente novamente.");
    }
  }
}

  return (
    <div className="login-page">
      <div className="login-wrapper">
        {/* LADO ESQUERDO: login + animação */}
        <div className="login-panel login-panel-left">
          <div className="ring">
            <i style={{ "--clr": "#00ff0a" }}></i>
            <i style={{ "--clr": "#ff0057" }}></i>
            <i style={{ "--clr": "#fffd44" }}></i>

            <form className="login-box" onSubmit={handleSubmit}>
              <h2>Login</h2>

              <div className="inputBx">
                <input
                  type="text"
                  placeholder="Usuário"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="inputBx">
                <input
                  type="password"
                  placeholder="Senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {erro && <div className="login-error">{erro}</div>}

              <div className="inputBx">
                <input type="submit" value="Entrar" />
              </div>
            </form>
          </div>
        </div>

        {/* LADO DIREITO: marca + CTA */}
        <div className="login-panel login-panel-right">
          <div className="login-brand">
            Ticket <span>one</span>
          </div>

          <div className="login-right-content">
            <h2>Não tem uma conta?</h2>
            <p>
              Crie sua conta para acompanhar seus eventos favoritos, guardar seus
              ingressos e gerenciar suas compras com segurança.
            </p>

            <button
              type="button"
              className="signup-cta"
              onClick={() => navigate("/cadastro")}
            >
              Começar agora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
