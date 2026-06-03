const listaDeConvidados = [
  "Ana",
  "Bruno",
  "Carla",
  "Diego",
  "Eduarda",
];

function listarConvidados() {
  return listaDeConvidados;
}

function adicionarConvidado(nome) {
  if (!nome || typeof nome !== "string") {
    throw new Error("Informe um nome válido para adicionar à lista.");
  }

  if (listaDeConvidados.includes(nome)) {
    return `${nome} já está na lista de convidados.`;
  }

  listaDeConvidados.push(nome);
  return `${nome} foi adicionado à lista de convidados.`;
}

function removerConvidado(nome) {
  const indice = listaDeConvidados.indexOf(nome);
  if (indice === -1) {
    return `${nome} não está na lista de convidados.`;
  }

  listaDeConvidados.splice(indice, 1);
  return `${nome} foi removido da lista de convidados.`;
}

function estaConvidado(nome) {
  return listaDeConvidados.includes(nome);
}

const resultado = {
  listaDeConvidados,
  listarConvidados,
  adicionarConvidado,
  removerConvidado,
  estaConvidado,
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = resultado;
}

// Exemplo de uso:
// console.log(listarConvidados());
// console.log(adicionarConvidado("Felipe"));
// console.log(removerConvidado("Bruno"));
// console.log(estaConvidado("Ana"));
