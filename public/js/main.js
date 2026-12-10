const header = document.getElementById("header");
const listaItems = document.getElementById("lista-produtos");
const contador = document.getElementById("itens-count");

function contarItens(){
  contador.textContent = listaItems.querySelectorAll(".item").length;
}

window.addEventListener("scroll", () =>{
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

contarItens();
