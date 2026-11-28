const API_URL = "http://localhost:3000/api/auth";

const btnEntrar = document.getElementById("entrar");

btnEntrar.addEventListener("click", async () => {
  const nome = document.getElementById("name").value.trim();
  const email = document.getElementById("Email").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const senha = document.getElementById("Senha").value;
  const senhaRep = document.getElementById("Senha-rep").value;

  if (!nome || !email || !senha) {
    alert("Preencha nome, e-mail e senha.");
    return;
  }
  if (senha !== senhaRep) {
    alert("As senhas não coincidem.");
    return;
  }

  btnEntrar.disabled = true;
  btnEntrar.textContent = "Criando conta";

  try {
    const res = await fetch(`${API_URL}/cadastro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email, telefone, senha }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Erro ao criar conta.");
      return;
    }

    alert("Conta criada com sucesso!");
    window.location.href = "login.html";
  } catch (err) {
    console.error(err);
    alert(
      "Não foi possível conectar ao servidor. Verifique se o backend está rodando.",
    );
  } finally {
    btnEntrar.disabled = false;
    btnEntrar.textContent = "Criar Conta";
  }
});
