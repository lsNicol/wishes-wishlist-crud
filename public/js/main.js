const header = document.getElementById("header");
const listaItens = document.getElementById("lista-produtos");
const contador = document.getElementById("itens-count");
const btnAddItem = document.getElementById("btn-addItem");
const itemTeste = listaItens.querySelector('li');

function contarItens(){
  contador.textContent = listaItens.querySelectorAll(".item").length;
}

window.addEventListener("scroll", () =>{
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

btnAddItem.addEventListener("click", () => {
  const newItem = itemTeste.cloneNode(true);
  listaItens.appendChild(newItem);
  contarItens();
});

async function carregarItens(){
  const resposta = await fetch("/api/produtos");
  const produtos = await resposta.json();
  function criarItem(item){
    const li = document.createElement('li');
    const img = document.createElement('img');
    img.classList.add("item__img");
    img.src = item.imagem;
    img.alt = item.nome;

    li.classList.add("item");
    li.appendChild(img);
    listaItens.appendChild(li);
  }
  produtos.forEach(item => criarItem(item));
  contarItens();
}

contarItens();
carregarItens();
