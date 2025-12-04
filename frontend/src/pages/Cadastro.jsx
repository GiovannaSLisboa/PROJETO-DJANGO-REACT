// frontend/src/pages/Cadastro.jsx
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/login/style.css";

export default function Cadastro() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erros, setErros] = useState({});

  async function handleRegister(e) {
    e.preventDefault();
    setMensagem("");
    setErros({});

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/register/",
        {
          username,
          email,
          password,
        }
      );

      setMensagem(
        response.data.detail ||
          "Conta criada com sucesso! Você já pode fazer login."
      );
      setUsername("");
      setEmail("");
      setPassword("");
    } catch (error) {
      if (error.response && error.response.data) {
        setErros(error.response.data);
      } else {
        setMensagem("Erro ao cadastrar. Tente novamente mais tarde.");
      }
    }
  }

  return (
    <div className="login-page">
      <div className="signup-wrapper">
        {/* LADO ESQUERDO – Marca + benefícios */}
        <div className="signup-left">
          <div className="login-brand">
            Ticket <span>one</span>
          </div>

          <h2>Crie sua conta</h2>
          <p className="signup-subtitle">
            Tenha todos os seus ingressos organizados em um só lugar e acompanhe
            os melhores eventos da sua região.
          </p>

          <ul className="signup-benefits">
            <li>Guarde seus ingressos de forma digital e segura.</li>
            <li>
              Acompanhe datas, horários e locais sem perder nenhum detalhe.
            </li>
            <li>Histórico das suas compras e confirmações em um clique.</li>
          </ul>
        </div>

        {/* LADO DIREITO – Formulário + botão de voltar */}
        <div className="signup-right">
          <div className="signup-right-content">
            <form className="signup-form" onSubmit={handleRegister}>
              <h3>Informações da conta</h3>

              <div className="signup-inputBx">
                <label>Usuário</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
                {erros.username && (
                  <span className="signup-error">
                    {Array.isArray(erros.username)
                      ? erros.username[0]
                      : erros.username}
                  </span>
                )}
              </div>

              <div className="signup-inputBx">
                <label>E-mail</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {erros.email && (
                  <span className="signup-error">
                    {Array.isArray(erros.email)
                      ? erros.email[0]
                      : erros.email}
                  </span>
                )}
              </div>

              <div className="signup-inputBx">
                <label>Senha</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                {erros.password && (
                  <span className="signup-error">
                    {Array.isArray(erros.password)
                      ? erros.password[0]
                      : erros.password}
                  </span>
                )}
              </div>

               <div className="signup-message">{mensagem}</div>

              <div className="signup-actions">
                <button type="submit" className="signup-cta">
                  Criar conta
                </button>
              </div>
            </form>

            {/* Botão embaixo do card */}
            <button
              type="button"
              className="signup-login-back"
              onClick={() => navigate("/")} // se seu login estiver em /login, mude aqui
            >
              Fazer login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
