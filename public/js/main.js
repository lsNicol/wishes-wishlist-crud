let todosProdutos = [];
const produtosPorId = new Map();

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
  todosProdutos.forEach(item => produtosPorId.set(item.id, item));
  mostrarItens(todosProdutos);
  addFiltros();
}

function mostrarItens(produtos){
  listaItens.replaceChildren();
  produtos.forEach(criarItem);
  contarItens();
}

const filtros = document.getElementById('filtros');
let filtroAtivo = filtros.querySelector('button');

function addFiltros(){
  const mapa = new Map();
  todosProdutos.forEach(item => {
    const atual = item.categoria;
    const count = mapa.get(atual) ?? 0;
    mapa.set(atual, count+1);
  });
  const categorias = [...mapa].sort((a, b) => b[1]-a[1]).map(([nome]) => nome);
  categorias.forEach(nome => {
    const btnFiltro = document.createElement('button');
    btnFiltro.textContent = nome;
    filtros.appendChild(btnFiltro);
  });
 filtros.querySelectorAll('button').forEach(btnFiltro => {
    btnFiltro.addEventListener('click', () =>{
      aplicarFiltro(btnFiltro.textContent);
      filtroAtivo.classList.remove('active');
      btnFiltro.classList.add('active');
      filtroAtivo = btnFiltro;
    });
  });
}
function aplicarFiltro(criterio){
  let visiveis = todosProdutos.filter(item => item.categoria === criterio);
  if (visiveis.length === 0)
    visiveis = todosProdutos;
  mostrarItens(visiveis);
}

const modal = document.getElementById('modal-details');
function abrirModal(item){
  const header = modal.querySelector('.modal__header');
  const eyebrown = header.querySelector('.modal__eyebrown');
  const nome = header.querySelector('.modal__title');
  nome.textContent = item.nome;
  eyebrown.textContent = `${item.categoria} / Item salvo`;

  const main = modal.querySelector('.modal__main');
  const preview = main.querySelector('.modal__preview');
  const img = preview.querySelector('.modal__img');
  img.src = item.imagem;
  img.alt = item.nome;

  const spanAbout = preview.querySelector('.modal-details__about');
  const prioridade = spanAbout.querySelector('.modal-details__prioridade');
  prioridade.textContent = `Prioridade ${item.prioridade}`;
  const categoria = spanAbout.querySelector('.modal-details__categoria');
  categoria.textContent = item.categoria;

  const conteudo = main.querySelector('.modal__conteudo');
  const descr = conteudo.querySelector('.modal__descr');
  descr.textContent = item.descricao;

  const ondeComprar = main.querySelector('.onde-comprar__header');
  const countLinks = ondeComprar.querySelector('.onde-comprar__contador');
  countLinks.textContent = `${item.urls.length} ${plural('link', item.urls.length)} de exemplo`;

  modal.showModal();
}

function plural(word, count) {
  return count > 1? word+'s' : word;
}

listaItens.addEventListener('click', (event) => {
  const card = event.target.closest('.item');
  if (!card) return;
  
  const item = produtosPorId.get(Number(card.dataset.id));
  abrirModal(item);
});

carregarItens();
