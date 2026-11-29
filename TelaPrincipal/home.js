// home.js — tela principal: nome do usuário logado e logout

const usuario = JSON.parse(localStorage.getItem("usuario"));

if (!usuario) {
  window.location.href = "../TelaCadastro/login.html";
} else {
  document.querySelector(".user span").textContent = usuario.nome;
}

document.querySelector(".logout").addEventListener("click", () => {
  localStorage.removeItem("usuario");
  window.location.href = "../TelaCadastro/login.html";
});

// filtros de estabelecimentos
const filtros = document.querySelectorAll("#opcao p");
const empresas = document.querySelectorAll(".empresas");

filtros.forEach((filtro) => {
  filtro.addEventListener("click", () => {
    filtros.forEach((f) => f.classList.remove("active"));
    filtro.classList.add("active");

    const tipo = filtro.textContent.trim().toLowerCase();

    empresas.forEach((empresa) => {
      const categoria = empresa.querySelector(".categoria").textContent.toLowerCase();

      let mostrar = true;
      if (tipo === "barbearia") mostrar = categoria.includes("barbearia");
      else if (tipo === "salão") mostrar = categoria.includes("salão");

      empresa.style.display = mostrar ? "" : "none";
    });
  });
});
