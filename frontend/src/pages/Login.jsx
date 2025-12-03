import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login/style.css";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    })
      .then(res => {
        if (res.status === 200) return res.json();
        throw new Error("Credenciais inválidas");
      })
      .then(data => {
        localStorage.setItem("token", data.token);
        navigate("/admin");
      })
      .catch(err => {
        setErrorMsg(err.message);
      });
  }

  return (
    <div id="container">
      <div className="banner">

        {/* Removemos totalmente a imagem */}
        <div className="footer">
          <h1 style={{ color: "#fafafa" }}>Bem-vindo(a) à Ticket One</h1>
        </div>
      </div>

      <div className="box-login">
        <center><h1>Olá!</h1></center>
        <h2>Seja Bem Vindo !!!</h2>

        <form className="box" onSubmit={handleSubmit}>
          <h2>Faça o seu login agora</h2>

          <input
            type="text"
            placeholder="Email"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            autoFocus
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          {errorMsg && (
            <div style={{ color: "#b00020", margin: "8px 0" }}>
              {errorMsg}
            </div>
          )}

          <button type="submit">Login</button>

          <a href="#"><p>Criar uma conta</p></a>

          {/* Removemos os ícones sociais */}
        </form>
      </div>
    </div>
  );
}
