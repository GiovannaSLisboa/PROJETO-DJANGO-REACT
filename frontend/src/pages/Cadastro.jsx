export default function Cadastro() {
  return (
    <div>
      <h1>Cadastro</h1>
      <form style={{ display: "flex", flexDirection: "column", width: "300px", gap: "10px" }}>
        <input type="text" placeholder="Nome" />
        <input type="email" placeholder="E-mail" />
        <input type="password" placeholder="Senha" />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}
