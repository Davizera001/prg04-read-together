// Usuários simulados. A senha em texto puro existe SOMENTE nos mocks (o backend real guardará hash).
// Login de teste: lucas@email.com / 123456
export const seedUsers = [
  { id: 1, name: 'Lucas Mendes', username: 'lucasmendes', email: 'lucas@email.com', password: '123456', bio: 'Leitor de clássicos e ficção científica. Sempre com um livro na mochila.', avatarUrl: null, createdAt: '2023-03-15T10:00:00' },
  { id: 2, name: 'Mariana Silva', username: 'mariana_silva', email: 'mariana@email.com', password: '123456', bio: 'Literatura brasileira é meu lugar favorito.', avatarUrl: null, createdAt: '2023-05-02T09:30:00' },
  { id: 3, name: 'Pedro Santos', username: 'pedrosantos', email: 'pedro@email.com', password: '123456', bio: 'Existencialismo, distopias e café.', avatarUrl: null, createdAt: '2022-09-20T14:00:00' },
  { id: 4, name: 'Ana Paula', username: 'anapaula', email: 'ana@email.com', password: '123456', bio: 'Professora de literatura e leitora voraz.', avatarUrl: null, createdAt: '2024-01-11T08:15:00' },
  { id: 5, name: 'Carlos Mendonça', username: 'carlosm', email: 'carlos@email.com', password: '123456', bio: 'Realismo mágico, sempre.', avatarUrl: null, createdAt: '2023-08-30T18:45:00' },
  { id: 6, name: 'João Pedro', username: 'joaopedro', email: 'joao@email.com', password: '123456', bio: '', avatarUrl: null, createdAt: '2025-02-14T11:20:00' },
  { id: 7, name: 'Beatriz Lima', username: 'bia_lima', email: 'bia@email.com', password: '123456', bio: 'Leio de tudo um pouco, principalmente poesia.', avatarUrl: null, createdAt: '2024-06-05T16:10:00' },
  { id: 8, name: 'Rafael Costa', username: 'rafaelcosta', email: 'rafael@email.com', password: '123456', bio: 'Clube do livro aos sábados.', avatarUrl: null, createdAt: '2022-11-18T20:00:00' },
];
