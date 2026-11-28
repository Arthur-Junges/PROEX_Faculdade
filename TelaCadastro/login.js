const API_URL = "http://localhost:3000/api/auth";

const btnEntrar = document.getElementById("entrar");

btnEntrar.addEventListener("click", async () => {
  const email = document.getElementById("Email").value.trim();
  const senha = document.getElementById("Senha").value;

  if (!email || !senha) {
    alert("Preencha e-mail e senha.");
    return;
  }

  btnEntrar.disabled = true;
  btnEntrar.textContent = "Entrando...";

  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "E-mail ou senha incorretos.");
      return;
    }

    // Salva o usuário logado no navegador
    localStorage.setItem("usuario", JSON.stringify(data.usuario));

    window.location.href = "../TelaPrincipal/home.html";
  } catch (err) {
    console.error(err);
    alert(
      "Não foi possível conectar ao servidor. Verifique se o backend está rodando.",
    );
  } finally {
    btnEntrar.disabled = false;
    btnEntrar.textContent = "ENTRAR";
  }
});
