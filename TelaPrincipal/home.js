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
