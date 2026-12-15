export function criarElemento(tag, classe, texto){
  const elemento = document.createElement(tag);
  elemento.classList.add(classe);
  if (texto) {
    elemento.textContent = texto;
  }
  return elemento;
}
