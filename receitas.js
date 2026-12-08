/*
  ============================================================
  RECEITAS DA BIBLIOTECA
  ============================================================
  Para adicionar uma receita nova, copie um bloco { ... } inteiro
  (do "{" até o "},"), cole logo abaixo do último e troque os textos.

  Campos:
    id          -> um nome curto, sem espaços nem acentos (vira o endereço da receita)
    nome        -> o título da receita
    tipo        -> "Espiritual" ou "Alimentícia"
    icone       -> um emoji
    quando      -> quando fazer
    passos      -> a lista de passos, cada um entre aspas, separados por vírgula
    porque      -> por que funciona (pode deixar "" se não tiver)
    fonte       -> quem indicou
    video       -> link do vídeo (deixe "" enquanto não tiver)
  ============================================================
*/

const RECEITAS = [
  {
    id: "limpeza-energetica-gargarejo",
    nome: "Limpeza energética: gargarejo com água, sal e limão",
    tipo: "Espiritual",
    icone: "🍋",
    quando: "Antes de dormir e ao acordar",
    passos: [
      "Fazer gargarejo com água, sal e limão.",
      "Depois, tomar água com suco de limão."
    ],
    porque: "Isso diminui o acúmulo de mau cheiro e o desconforto no estômago e na boca. Por isso é considerado uma limpeza e proteção física e espiritual, porque o mau cheiro atrai más energias.",
    fonte: "Indicação de Halu Gamashi, no YouTube.",
    video: ""
  },

];
