const botoes = document.querySelectorAll(".filtros button");
const trabalhos = document.querySelectorAll(".trabalho");

// Mostra só os trabalhos do serviço escolhido
function filtrar(servico) {
  trabalhos.forEach((trabalho) => {
    const combina = servico === "todos" || trabalho.dataset.servico === servico;
    trabalho.hidden = !combina;
  });

  botoes.forEach((botao) => {
    botao.setAttribute("aria-pressed", botao.dataset.filtro === servico);
  });
}

// Vale para os botões da galeria e para os cards de serviço
document.querySelectorAll("[data-filtro]").forEach((item) => {
  item.addEventListener("click", () => filtrar(item.dataset.filtro));
});
