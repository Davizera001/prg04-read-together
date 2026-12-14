// Dados semente: avaliações, curtidas, seguidores e bibliotecas.
// Avaliação: [id, userId, bookId, nota, comentário, criadaEm]
export const seedReviews = [
  [1, 1, 2, 4, 'Livre e direto: Camus consegue transmitir o absurdo da condição humana de forma simples e devastadora.', '2025-03-12T20:10:00'],
  [2, 1, 3, 5, 'Impactante e assustadoramente atual. O controle da informação e a vigilância são retratados com uma precisão que ainda causa arrepios.', '2025-03-10T21:00:00'],
  [3, 1, 1, 5, 'Uma narrativa genial sobre ciúme e perspectiva. Capitu falou ou o Bentinho é a verdadeira protagonista.', '2025-03-01T19:30:00'],
  [4, 1, 6, 4, 'Curto e perturbador. A transformação de Gregor é só o começo do desconforto.', '2025-02-20T18:00:00'],
  [5, 1, 8, 5, 'Macondo entra na cabeça e não sai. Cada geração repete os mesmos erros com novos nomes.', '2025-02-11T22:15:00'],
  [6, 1, 12, 4, 'Prosa seca como a paisagem. A cena da cachorra Baleia é de partir o coração.', '2025-01-28T17:40:00'],
  [7, 1, 13, 4, 'Distopia sobre livros que parece mais próxima a cada ano.', '2025-01-15T20:20:00'],
  [8, 1, 4, 5, 'Parece infantil, mas cada releitura revela algo novo sobre amizade e perda.', '2025-01-05T09:10:00'],
  [9, 1, 7, 4, 'Desconfortável do começo ao fim, e é isso que o torna necessário.', '2024-12-20T21:30:00'],
  [10, 2, 2, 5, 'Uma obra-prima absoluta sobre o absurdo e a condição humana. A escrita de Camus é seca, precisa e cortante, inesquecível.', '2026-02-14T19:00:00'],
  [11, 3, 2, 4, 'Inquietante e existencialista. Meursault é um personagem complexo em sua aparente indiferença.', '2026-02-10T20:30:00'],
  [12, 4, 2, 4, 'Uma obra profunda sobre o absurdo e a condição humana.', '2026-03-02T08:45:00'],
  [13, 5, 3, 5, 'O clássico de Orwell continua mais atual do que nunca.', '2026-03-04T13:00:00'],
  [14, 2, 1, 5, 'A ambiguidade fascinante de Bentinho e Capitu continua rendendo debate.', '2026-03-05T21:10:00'],
  [15, 3, 3, 5, 'Leitura obrigatória. O duplipensar é assustador de tão bem construído.', '2026-01-22T19:45:00'],
  [16, 6, 3, 4, 'Denso, mas vale cada página.', '2026-01-30T12:00:00'],
  [17, 7, 1, 4, 'Machado entrega ironia e ambiguidade em capítulos curtíssimos.', '2026-02-02T15:30:00'],
  [18, 8, 1, 5, 'Releio a cada dois anos e sempre percebo algo novo.', '2026-02-18T10:20:00'],
  [19, 2, 5, 5, 'Linguagem inventiva e uma travessia inesquecível pelo sertão.', '2026-01-12T16:00:00'],
  [20, 3, 5, 4, 'Exige paciência, mas recompensa com uma das vozes mais originais da nossa literatura.', '2026-01-25T18:10:00'],
  [21, 4, 7, 5, 'Saramago constrói uma alegoria cruel sobre o que nos torna humanos.', '2026-02-25T21:00:00'],
  [22, 5, 8, 5, 'Realismo mágico no seu ponto mais alto.', '2026-03-08T07:50:00'],
  [23, 6, 8, 5, 'Uma saga familiar que mistura fantasia e história com maestria.', '2026-02-27T22:00:00'],
  [24, 7, 4, 5, 'Um livro pequeno com uma mensagem enorme.', '2026-01-18T14:25:00'],
  [25, 8, 4, 4, 'Simples e delicado; ótimo para reler em fases diferentes da vida.', '2026-02-08T11:00:00'],
  [26, 2, 6, 5, 'Kafka em estado puro: absurdo, angústia e humor sombrio.', '2026-03-01T20:00:00'],
  [27, 5, 6, 4, 'Perturbador na medida certa.', '2026-02-16T09:15:00'],
  [28, 3, 10, 4, 'Sátira afiada que continua incômoda e atual.', '2026-02-05T19:20:00'],
  [29, 4, 13, 5, 'Bradbury entendeu cedo demais o que a distração faz com a gente.', '2026-03-06T17:30:00'],
  [30, 6, 14, 5, 'Construção de mundo impressionante, com política e ecologia entrelaçadas.', '2026-01-29T23:00:00'],
  [31, 7, 15, 4, 'Ótima visão geral, ainda que discutível em alguns pontos.', '2026-02-12T13:40:00'],
  [32, 8, 17, 5, 'Um relato íntimo e inesquecível.', '2026-02-21T18:55:00'],
  [33, 2, 18, 4, 'Poético e provocativo; pede leitura lenta.', '2026-01-08T21:35:00'],
  [34, 5, 12, 5, 'Graciliano diz em poucas páginas o que muitos não dizem em centenas.', '2026-02-09T16:45:00'],
  [35, 4, 3, 4, 'Um aviso que ninguém deveria ignorar.', '2026-03-09T09:00:00'],
];

// Curtida: [userId, reviewId]  (ninguém curte a própria avaliação)
export const seedLikes = [
  [3, 10], [4, 10], [5, 10], [1, 10], [6, 10], [7, 10],
  [2, 11], [1, 11], [5, 11], [1, 12], [1, 13], [2, 13], [3, 13], [4, 13],
  [3, 14], [1, 14], [4, 15], [1, 19], [3, 19], [1, 22], [2, 22], [3, 22],
  [1, 23], [3, 2], [5, 2], [2, 2], [3, 1], [4, 5],
];

// Seguir: [seguidorId, seguidoId]
export const seedFollows = [
  [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7], [1, 8],
  [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1],
  [2, 3], [3, 2], [4, 2], [5, 2], [6, 2], [7, 4], [8, 3], [2, 4],
];

// Biblioteca: [userId, bookId]
export const seedLibrary = [
  ...Array.from({ length: 15 }, (_, i) => [1, i + 1]),
  [2, 1], [2, 2], [2, 3], [2, 5], [2, 6], [2, 8], [2, 18],
  [3, 2], [3, 3], [3, 5], [3, 10], [3, 11],
  [4, 2], [4, 4], [4, 7], [4, 13],
  [5, 3], [5, 6], [5, 8], [5, 12],
  [6, 3], [6, 8], [6, 14],
  [7, 1], [7, 4], [7, 15],
  [8, 1], [8, 4], [8, 17],
];
