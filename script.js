const generos = ["Fantasia", "Terror", "Romance", "Ficção Científica", "Dark Romance", "Aventura", "Horror", "Suspense", "Mistério"];
const especies = ["um vampiro", "uma fada", "um robô", "um humano amaldiçoado", "um alien", "um dinossauro", "um demônio"];
const profissoes = ["detetive", "médico", "assassino", "professor", "príncipe", "advogado", "CEO", "cantor", "mafioso"];
const acontecimentos = [
  "encontra um artefato antigo",
  "perde a memória",
  "descobre um segredo proibido",
  "faz um pacto estranho",
  "entra em um casamento falso",
  "viaja no tempo",
  "mata alguém",
  "sofre uma traição",
  "morre"
];
const consequencias = [
  "salva o mundo",
  "se torna o vilão",
  "destrói tudo",
  "muda o destino da humanidade",
  "se apaixona",
  "se torna rei",
  "se autoexila",
  "é exilado",
  "vira nômade",
  "se perde na própria ganância",
  "vai vender arte na praia"
];

function sortear(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

function gerarIdeia() {
  document.getElementById("genero").innerText = sortear(generos);
  document.getElementById("especie").innerText = sortear(especies);
  document.getElementById("profissao").innerText = sortear(profissoes);
  document.getElementById("acontecimento").innerText = sortear(acontecimentos);
  document.getElementById("consequencia").innerText = sortear(consequencias);
}