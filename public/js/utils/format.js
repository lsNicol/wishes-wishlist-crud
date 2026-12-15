export function formatarPreco(preco){
  return preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function plural(word, count) {
  return count > 1? word+'s' : word;
}
