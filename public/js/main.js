import { formatarPreco, plural } from '/js/utils/format.js';
import { criarElemento } from '/js/utils/dom.js';

let todosProdutos = [];
const produtosPorId = new Map();

const header = document.getElementById("header");
const listaItens = document.getElementById("lista-produtos");
const contador = document.getElementById("itens-count");
const btnAddItem = document.getElementById("btn-addItem");

function contarItens(){
  contador.textContent = listaItens.querySelectorAll(".item").length;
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

function criarLoja(loja, menorPreco){
  const { hostname, pathname } = new URL(loja.url);
  const li = criarElemento('li', 'loja');

  const info = criarElemento('div', 'loja__info');
  info.append(criarElemento('h4', 'loja__nome', loja.nome));
  const link = criarElemento('a', 'loja__link', `${hostname}${pathname} `);
  link.href = loja.url;
  link.target = '_blank';
  link.rel = 'noopener';
  const icone = criarElemento('i', 'fa-solid');
  icone.classList.add('fa-arrow-up-right');
  link.append(icone);
  info.append(link);

  const valor = criarElemento('div', 'loja__valor');
  valor.append(criarElemento('p', 'loja__preco', formatarPreco(loja.preco)));
  if (menorPreco) valor.append(criarElemento('p', 'loja__selo', 'Menor preço'));

  li.append(info, valor);
  return li;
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
  countLinks.textContent = `${item.lojas.length} ${plural('link', item.lojas.length)} de exemplo`;

  const listaLojas = conteudo.querySelector('.onde-comprar__lista');
  listaLojas.replaceChildren(...[...item.lojas]
    .sort((a, b) => a.preco - b.preco)
    .map((loja, i) => criarLoja(loja, i === 0)));

  modal.showModal();
  limitarLista(listaLojas);
}

modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});

modal.querySelectorAll('.modal__close, .modal-details__fechar')
  .forEach(btn  => btn.addEventListener('click', () => modal.close()));

modal.querySelectorAll('.modal__close, .modal-details__fechar')
  .forEach(btn => btn.addEventListener('click', () => modal.close()));

modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});

const LIMITE_LOJAS = 3;
function limitarLista(lista){
  const rolavel = lista.children.length > LIMITE_LOJAS;
  lista.classList.toggle('onde-comprar__lista--rolavel', rolavel);
  lista.classList.remove('onde-comprar__lista--fim');
  lista.scrollTop = 0;
  lista.style.maxHeight = '';
  if (!rolavel) return;
  const ultimo = lista.children[LIMITE_LOJAS - 1];
  lista.style.maxHeight = `${ultimo.offsetTop + ultimo.offsetHeight * 0.6}px`;
}

modal.querySelector('.onde-comprar__lista').addEventListener('scroll', (event) => {
  const lista = event.currentTarget;
  const fim = lista.scrollTop + lista.clientHeight >= lista.scrollHeight - 1;
  lista.classList.toggle('onde-comprar__lista--fim', fim);
});

listaItens.addEventListener('click', (event) => {
  const card = event.target.closest('.item');
  if (!card) return;
  
  const item = produtosPorId.get(Number(card.dataset.id));
  abrirModal(item);
});

carregarItens();
