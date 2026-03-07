document.querySelector("form").addEventListener("submit", function(event) {
  event.preventDefault();

  const usuario = document.getElementById("usuario").value;
  const senha   = document.getElementById("senha").value;
  const msg     = document.getElementById("mensagem");

  if (usuario === "admin" && senha === "123") {
    msg.textContent = "✓ Login bem-sucedido! Seja bem-vindo!";
    msg.className   = "mensagem sucesso";
  } else {
    msg.textContent = "✗ Usuário ou senha incorretos.";
    msg.className   = "mensagem erro";
  }
});