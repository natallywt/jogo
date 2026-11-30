export function aleatorio(lista) {
  const posicao = Math.floor(Math.random() * lista.length);
  return lista[posicao];
}

export function embaralhar(lista) {
  const resultado = [...lista];

  for (let indice = resultado.length - 1; indice > 0; indice -= 1) {
    const indiceAleatorio = Math.floor(Math.random() * (indice + 1));
    [resultado[indice], resultado[indiceAleatorio]] = [
      resultado[indiceAleatorio],
      resultado[indice],
    ];
  }

  return resultado;
}