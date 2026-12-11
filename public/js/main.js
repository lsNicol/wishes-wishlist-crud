let todosProdutos = [];

const header = document.getElementById("header");
const listaItens = document.getElementById("lista-produtos");
const contador = document.getElementById("itens-count");
const btnAddItem = document.getElementById("btn-addItem");

function contarItens(){
  contador.textContent = listaItens.querySelectorAll(".item").length;
}

function formatarPreco(preco){
  return preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function criarElemento(tag, classe, texto){
  const elemento = document.createElement(tag);
  elemento.classList.add(classe);
  if (texto) {
    elemento.textContent = texto;
  }
  return elemento;
}
const nomesPrioridade = {
  alta: "Alta",
  media: "Média",
  baixa: "Baixa",
};
function criarItem(item){
  const li = criarElemento("li", "item");
  li.dataset.prioridade = item.prioridade;
  li.dataset.categoria = item.categoria;
  li.dataset.id = item.id;

  const img = criarElemento("img", "item__img");
  img.src = item.imagem;
  img.alt = item.nome;

  const info = criarElemento("div", "item__info");
  const descr = criarElemento("span", "item__descr");
  const categoria = criarElemento("p", "item__class", item.categoria);

  const badge = criarElemento("span", "badge-prioridade");

  const badgeIcon = criarElemento("img", "badge-icon");
  badgeIcon.src = `/img/icons/prioridade-${item.prioridade}.svg`;
  badgeIcon.alt = "";
  badgeIcon.width = 13;
  badgeIcon.height = 13;

  const badgeText = criarElemento("p", "badge-text", nomesPrioridade[item.prioridade]);
  const nome = criarElemento("h3", "item__nome", item.nome);
  const preco = criarElemento("p", "item__preco", formatarPreco(item.preco));

  badge.append(badgeIcon, badgeText);
  descr.append(categoria, badge);
  info.append(descr, nome, preco);
  li.append(img, info);
  listaItens.appendChild(li);
}


window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
});

btnAddItem.addEventListener("click", () => {
  const itemTeste = listaItens.querySelector("li");
  const newItem = itemTeste.cloneNode(true);
  listaItens.appendChild(newItem);
  contarItens();
});

async function carregarItens(){
  const resposta = await fetch("/api/produtos");
  todosProdutos = await resposta.json();
  mostrarItens(todosProdutos);
}

function mostrarItens(produtos){
  listaItens.replaceChildren();
  produtos.forEach(criarItem);
  contarItens();
}

carregarItens();
