function calcularMedia(numeros) {
  if (!Array.isArray(numeros) || numeros.length === 0) {
    throw new Error("Informe um array de números para calcular a média.");
  }

  const soma = numeros.reduce((acc, valor) => {
    const numero = Number(valor);
    if (Number.isNaN(numero)) {
      throw new Error("Todos os itens do array devem ser números válidos.");
    }
    return acc + numero;
  }, 0);

  return soma / numeros.length;
}

function formatarMedia(media) {
  return Number(media.toFixed(2));
}

function calcularMediaFormatada(numeros) {
  const media = calcularMedia(numeros);
  return formatarMedia(media);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    calcularMedia,
    formatarMedia,
    calcularMediaFormatada,
  };
}

// Exemplo de uso:
// const notas = [8, 7.5, 9.2, 10];
// console.log(calcularMedia(notas));
// console.log(calcularMediaFormatada(notas));
