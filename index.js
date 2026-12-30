const botaoMenu = document.querySelector(".menu");
const linksMenu = document.querySelector(".links");
const botaoPedido = document.getElementById("fazer-pedido");
const mensagemPedido = document.getElementById("mensagem-pedido");

botaoMenu.addEventListener("click", () => {
    const menuAberto = linksMenu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(menuAberto));
    botaoMenu.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );
});

linksMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        linksMenu.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    });
});

botaoPedido.addEventListener("click", () => {
    mensagemPedido.hidden = !mensagemPedido.hidden;
    botaoPedido.textContent = mensagemPedido.hidden ? "Quero pedir" : "Fechar mensagem";
});
