-- ReadTogether: dados iniciais (equivalentes aos mocks do frontend).
-- Execute DEPOIS de database/schema.sql. Todos os usuários ficam com a senha 123456.
-- Requer a extensão pgcrypto (gera hash BCrypt compatível com o Spring Security).
-- Se usar este arquivo, defina app.seed.enabled=false para o DataLoader não duplicar.

create extension if not exists pgcrypto;

begin;

-- users
insert into users (id, name, username, email, password, bio, created_at) values (1, 'Lucas Mendes', 'lucasmendes', 'lucas@email.com', crypt('123456', gen_salt('bf', 10)), 'Leitor de clássicos e ficção científica. Sempre com um livro na mochila.', '2023-03-15 10:00:00');
insert into users (id, name, username, email, password, bio, created_at) values (2, 'Mariana Silva', 'mariana_silva', 'mariana@email.com', crypt('123456', gen_salt('bf', 10)), 'Literatura brasileira é meu lugar favorito.', '2023-05-02 09:30:00');
insert into users (id, name, username, email, password, bio, created_at) values (3, 'Pedro Santos', 'pedrosantos', 'pedro@email.com', crypt('123456', gen_salt('bf', 10)), 'Existencialismo, distopias e café.', '2022-09-20 14:00:00');
insert into users (id, name, username, email, password, bio, created_at) values (4, 'Ana Paula', 'anapaula', 'ana@email.com', crypt('123456', gen_salt('bf', 10)), 'Professora de literatura e leitora voraz.', '2024-01-11 08:15:00');
insert into users (id, name, username, email, password, bio, created_at) values (5, 'Carlos Mendonça', 'carlosm', 'carlos@email.com', crypt('123456', gen_salt('bf', 10)), 'Realismo mágico, sempre.', '2023-08-30 18:45:00');
insert into users (id, name, username, email, password, bio, created_at) values (6, 'João Pedro', 'joaopedro', 'joao@email.com', crypt('123456', gen_salt('bf', 10)), '', '2025-02-14 11:20:00');
insert into users (id, name, username, email, password, bio, created_at) values (7, 'Beatriz Lima', 'bia_lima', 'bia@email.com', crypt('123456', gen_salt('bf', 10)), 'Leio de tudo um pouco, principalmente poesia.', '2024-06-05 16:10:00');
insert into users (id, name, username, email, password, bio, created_at) values (8, 'Rafael Costa', 'rafaelcosta', 'rafael@email.com', crypt('123456', gen_salt('bf', 10)), 'Clube do livro aos sábados.', '2022-11-18 20:00:00');

-- books
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (1, 'Dom Casmurro', 'Machado de Assis', '9788535911664', 'Bentinho, já maduro, revisita a juventude e o amor por Capitu para decidir se foi traído pelo melhor amigo. Um dos romances mais ambíguos da literatura brasileira.', '/images/capas/capa-padrao.svg', 1899, 256, '2026-01-02 10:00:00');
insert into book_categories (book_id, category) values (1, 'Ficção');
insert into book_categories (book_id, category) values (1, 'Clássicos');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (2, 'O Estrangeiro', 'Albert Camus', '9788525041940', 'Em Argel, Meursault recebe a notícia da morte de sua mãe. No dia seguinte, vai à praia, reencontra uma antiga colega e envolve-se em um crime absurdo na praia. Uma das maiores obras do existencialismo.', '/images/capas/capa-padrao.svg', 1942, 120, '2026-01-03 10:00:00');
insert into book_categories (book_id, category) values (2, 'Ficção');
insert into book_categories (book_id, category) values (2, 'Clássicos');
insert into book_categories (book_id, category) values (2, 'Filosofia');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (3, '1984', 'George Orwell', '9788535914849', 'Em um Estado totalitário que vigia tudo e todos, Winston Smith ousa pensar por conta própria e registrar suas ideias em um diário. Uma distopia sobre poder, linguagem e verdade.', '/images/capas/capa-padrao.svg', 1949, 416, '2026-01-04 10:00:00');
insert into book_categories (book_id, category) values (3, 'Ficção');
insert into book_categories (book_id, category) values (3, 'Clássicos');
insert into book_categories (book_id, category) values (3, 'Sci-Fi');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (4, 'O Pequeno Príncipe', 'Antoine de Saint-Exupéry', '9788522031450', 'Um aviador perdido no deserto conhece um menino vindo de outro planeta. Uma fábula sobre amizade, amor e o olhar das crianças.', '/images/capas/capa-padrao.svg', 1943, 96, '2026-01-05 10:00:00');
insert into book_categories (book_id, category) values (4, 'Ficção');
insert into book_categories (book_id, category) values (4, 'Clássicos');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (5, 'Grande Sertão: Veredas', 'Guimarães Rosa', '9788520925270', 'Riobaldo, ex-jagunço, narra sua vida e seu amor por Diadorim em uma travessia pelo sertão, entre pactos, guerras e dúvidas.', '/images/capas/capa-padrao.svg', 1956, 624, '2026-01-06 10:00:00');
insert into book_categories (book_id, category) values (5, 'Ficção');
insert into book_categories (book_id, category) values (5, 'Clássicos');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (6, 'A Metamorfose', 'Franz Kafka', '9788572327749', 'Gregor Samsa acorda transformado em um inseto monstruoso e vê a família se afastar. Uma novela sobre alienação e isolamento.', '/images/capas/capa-padrao.svg', 1915, 96, '2026-01-07 10:00:00');
insert into book_categories (book_id, category) values (6, 'Ficção');
insert into book_categories (book_id, category) values (6, 'Clássicos');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (7, 'Ensaio Sobre a Cegueira', 'José Saramago', '9788535902778', 'Uma epidemia de cegueira branca se espalha por uma cidade e expõe o melhor e o pior das pessoas.', '/images/capas/capa-padrao.svg', 1995, 312, '2026-01-08 10:00:00');
insert into book_categories (book_id, category) values (7, 'Ficção');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (8, 'Cem Anos de Solidão', 'Gabriel García Márquez', '9788501012456', 'A saga da família Buendía em Macondo, entre amores, guerras e profecias, ao longo de sete gerações.', '/images/capas/capa-padrao.svg', 1967, 448, '2026-01-09 10:00:00');
insert into book_categories (book_id, category) values (8, 'Ficção');
insert into book_categories (book_id, category) values (8, 'Clássicos');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (9, 'Memórias Póstumas de Brás Cubas', 'Machado de Assis', '9788535911879', 'Um defunto-autor conta a própria vida com ironia e desprezo pelas convenções sociais.', '/images/capas/capa-padrao.svg', 1881, 272, '2026-01-10 10:00:00');
insert into book_categories (book_id, category) values (9, 'Ficção');
insert into book_categories (book_id, category) values (9, 'Clássicos');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (10, 'A Revolução dos Bichos', 'George Orwell', '9788535909555', 'Os animais de uma fazenda expulsam os humanos e tentam construir uma sociedade igualitária, até que alguns se tornam mais iguais que outros.', '/images/capas/capa-padrao.svg', 1945, 152, '2026-01-11 10:00:00');
insert into book_categories (book_id, category) values (10, 'Ficção');
insert into book_categories (book_id, category) values (10, 'Clássicos');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (11, 'O Processo', 'Franz Kafka', '9788535931242', 'Josef K. é preso e julgado por um crime que nunca lhe é explicado. Um retrato sufocante da burocracia.', '/images/capas/capa-padrao.svg', 1925, 288, '2026-01-12 10:00:00');
insert into book_categories (book_id, category) values (11, 'Ficção');
insert into book_categories (book_id, category) values (11, 'Clássicos');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (12, 'Vidas Secas', 'Graciliano Ramos', '9788501061584', 'A família de retirantes de Fabiano luta contra a seca e a miséria no sertão nordestino.', '/images/capas/capa-padrao.svg', 1938, 176, '2026-01-13 10:00:00');
insert into book_categories (book_id, category) values (12, 'Ficção');
insert into book_categories (book_id, category) values (12, 'Clássicos');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (13, 'Fahrenheit 451', 'Ray Bradbury', '9788525056047', 'Em um futuro em que os livros são proibidos, o bombeiro Montag, encarregado de queimá-los, começa a questionar o próprio trabalho.', '/images/capas/capa-padrao.svg', 1953, 216, '2026-01-14 10:00:00');
insert into book_categories (book_id, category) values (13, 'Ficção');
insert into book_categories (book_id, category) values (13, 'Sci-Fi');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (14, 'Duna', 'Frank Herbert', '9788576573135', 'Paul Atreides muda-se para o planeta desértico Arrakis, única fonte da especiaria mais valiosa do universo, e se vê no centro de uma disputa de poder.', '/images/capas/capa-padrao.svg', 1965, 680, '2026-01-15 10:00:00');
insert into book_categories (book_id, category) values (14, 'Ficção');
insert into book_categories (book_id, category) values (14, 'Sci-Fi');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (15, 'Sapiens: Uma Breve História da Humanidade', 'Yuval Noah Harari', '9788525432186', 'Um panorama da história da nossa espécie, da Revolução Cognitiva aos dias de hoje.', '/images/capas/capa-padrao.svg', 2011, 464, '2026-01-16 10:00:00');
insert into book_categories (book_id, category) values (15, 'Não-Ficção');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (16, 'A Rosa do Povo', 'Carlos Drummond de Andrade', '9788535915082', 'Coletânea de poemas que une lirismo e consciência social, escrita durante a Segunda Guerra Mundial.', '/images/capas/capa-padrao.svg', 1945, 224, '2026-01-17 10:00:00');
insert into book_categories (book_id, category) values (16, 'Poesia');
insert into book_categories (book_id, category) values (16, 'Clássicos');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (17, 'O Diário de Anne Frank', 'Anne Frank', '9788501061553', 'O diário de uma adolescente judia escondida em Amsterdã durante a ocupação nazista.', '/images/capas/capa-padrao.svg', 1947, 352, '2026-01-18 10:00:00');
insert into book_categories (book_id, category) values (17, 'Biografias');
insert into book_categories (book_id, category) values (17, 'Não-Ficção');
insert into books (id, title, author, isbn, description, cover_url, publication_year, page_count, created_at) values (18, 'Assim Falou Zaratustra', 'Friedrich Nietzsche', '9788572326414', 'Nietzsche narra a jornada de Zaratustra, que desce da montanha para anunciar o além-do-homem.', '/images/capas/capa-padrao.svg', 1883, 400, '2026-01-19 10:00:00');
insert into book_categories (book_id, category) values (18, 'Filosofia');
insert into book_categories (book_id, category) values (18, 'Clássicos');

-- reviews
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (1, 1, 2, 4, 'Livre e direto: Camus consegue transmitir o absurdo da condição humana de forma simples e devastadora.', '2025-03-12 20:10:00', '2025-03-12 20:10:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (2, 1, 3, 5, 'Impactante e assustadoramente atual. O controle da informação e a vigilância são retratados com uma precisão que ainda causa arrepios.', '2025-03-10 21:00:00', '2025-03-10 21:00:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (3, 1, 1, 5, 'Uma narrativa genial sobre ciúme e perspectiva. Capitu falou ou o Bentinho é a verdadeira protagonista.', '2025-03-01 19:30:00', '2025-03-01 19:30:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (4, 1, 6, 4, 'Curto e perturbador. A transformação de Gregor é só o começo do desconforto.', '2025-02-20 18:00:00', '2025-02-20 18:00:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (5, 1, 8, 5, 'Macondo entra na cabeça e não sai. Cada geração repete os mesmos erros com novos nomes.', '2025-02-11 22:15:00', '2025-02-11 22:15:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (6, 1, 12, 4, 'Prosa seca como a paisagem. A cena da cachorra Baleia é de partir o coração.', '2025-01-28 17:40:00', '2025-01-28 17:40:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (7, 1, 13, 4, 'Distopia sobre livros que parece mais próxima a cada ano.', '2025-01-15 20:20:00', '2025-01-15 20:20:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (8, 1, 4, 5, 'Parece infantil, mas cada releitura revela algo novo sobre amizade e perda.', '2025-01-05 09:10:00', '2025-01-05 09:10:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (9, 1, 7, 4, 'Desconfortável do começo ao fim, e é isso que o torna necessário.', '2024-12-20 21:30:00', '2024-12-20 21:30:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (10, 2, 2, 5, 'Uma obra-prima absoluta sobre o absurdo e a condição humana. A escrita de Camus é seca, precisa e cortante, inesquecível.', '2026-02-14 19:00:00', '2026-02-14 19:00:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (11, 3, 2, 4, 'Inquietante e existencialista. Meursault é um personagem complexo em sua aparente indiferença.', '2026-02-10 20:30:00', '2026-02-10 20:30:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (12, 4, 2, 4, 'Uma obra profunda sobre o absurdo e a condição humana.', '2026-03-02 08:45:00', '2026-03-02 08:45:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (13, 5, 3, 5, 'O clássico de Orwell continua mais atual do que nunca.', '2026-03-04 13:00:00', '2026-03-04 13:00:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (14, 2, 1, 5, 'A ambiguidade fascinante de Bentinho e Capitu continua rendendo debate.', '2026-03-05 21:10:00', '2026-03-05 21:10:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (15, 3, 3, 5, 'Leitura obrigatória. O duplipensar é assustador de tão bem construído.', '2026-01-22 19:45:00', '2026-01-22 19:45:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (16, 6, 3, 4, 'Denso, mas vale cada página.', '2026-01-30 12:00:00', '2026-01-30 12:00:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (17, 7, 1, 4, 'Machado entrega ironia e ambiguidade em capítulos curtíssimos.', '2026-02-02 15:30:00', '2026-02-02 15:30:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (18, 8, 1, 5, 'Releio a cada dois anos e sempre percebo algo novo.', '2026-02-18 10:20:00', '2026-02-18 10:20:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (19, 2, 5, 5, 'Linguagem inventiva e uma travessia inesquecível pelo sertão.', '2026-01-12 16:00:00', '2026-01-12 16:00:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (20, 3, 5, 4, 'Exige paciência, mas recompensa com uma das vozes mais originais da nossa literatura.', '2026-01-25 18:10:00', '2026-01-25 18:10:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (21, 4, 7, 5, 'Saramago constrói uma alegoria cruel sobre o que nos torna humanos.', '2026-02-25 21:00:00', '2026-02-25 21:00:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (22, 5, 8, 5, 'Realismo mágico no seu ponto mais alto.', '2026-03-08 07:50:00', '2026-03-08 07:50:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (23, 6, 8, 5, 'Uma saga familiar que mistura fantasia e história com maestria.', '2026-02-27 22:00:00', '2026-02-27 22:00:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (24, 7, 4, 5, 'Um livro pequeno com uma mensagem enorme.', '2026-01-18 14:25:00', '2026-01-18 14:25:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (25, 8, 4, 4, 'Simples e delicado; ótimo para reler em fases diferentes da vida.', '2026-02-08 11:00:00', '2026-02-08 11:00:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (26, 2, 6, 5, 'Kafka em estado puro: absurdo, angústia e humor sombrio.', '2026-03-01 20:00:00', '2026-03-01 20:00:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (27, 5, 6, 4, 'Perturbador na medida certa.', '2026-02-16 09:15:00', '2026-02-16 09:15:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (28, 3, 10, 4, 'Sátira afiada que continua incômoda e atual.', '2026-02-05 19:20:00', '2026-02-05 19:20:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (29, 4, 13, 5, 'Bradbury entendeu cedo demais o que a distração faz com a gente.', '2026-03-06 17:30:00', '2026-03-06 17:30:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (30, 6, 14, 5, 'Construção de mundo impressionante, com política e ecologia entrelaçadas.', '2026-01-29 23:00:00', '2026-01-29 23:00:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (31, 7, 15, 4, 'Ótima visão geral, ainda que discutível em alguns pontos.', '2026-02-12 13:40:00', '2026-02-12 13:40:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (32, 8, 17, 5, 'Um relato íntimo e inesquecível.', '2026-02-21 18:55:00', '2026-02-21 18:55:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (33, 2, 18, 4, 'Poético e provocativo; pede leitura lenta.', '2026-01-08 21:35:00', '2026-01-08 21:35:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (34, 5, 12, 5, 'Graciliano diz em poucas páginas o que muitos não dizem em centenas.', '2026-02-09 16:45:00', '2026-02-09 16:45:00');
insert into reviews (id, user_id, book_id, rating, comment_text, created_at, updated_at) values (35, 4, 3, 4, 'Um aviso que ninguém deveria ignorar.', '2026-03-09 09:00:00', '2026-03-09 09:00:00');

-- review_likes
insert into review_likes (user_id, review_id, created_at) values (3, 10, now());
insert into review_likes (user_id, review_id, created_at) values (4, 10, now());
insert into review_likes (user_id, review_id, created_at) values (5, 10, now());
insert into review_likes (user_id, review_id, created_at) values (1, 10, now());
insert into review_likes (user_id, review_id, created_at) values (6, 10, now());
insert into review_likes (user_id, review_id, created_at) values (7, 10, now());
insert into review_likes (user_id, review_id, created_at) values (2, 11, now());
insert into review_likes (user_id, review_id, created_at) values (1, 11, now());
insert into review_likes (user_id, review_id, created_at) values (5, 11, now());
insert into review_likes (user_id, review_id, created_at) values (1, 12, now());
insert into review_likes (user_id, review_id, created_at) values (1, 13, now());
insert into review_likes (user_id, review_id, created_at) values (2, 13, now());
insert into review_likes (user_id, review_id, created_at) values (3, 13, now());
insert into review_likes (user_id, review_id, created_at) values (4, 13, now());
insert into review_likes (user_id, review_id, created_at) values (3, 14, now());
insert into review_likes (user_id, review_id, created_at) values (1, 14, now());
insert into review_likes (user_id, review_id, created_at) values (4, 15, now());
insert into review_likes (user_id, review_id, created_at) values (1, 19, now());
insert into review_likes (user_id, review_id, created_at) values (3, 19, now());
insert into review_likes (user_id, review_id, created_at) values (1, 22, now());
insert into review_likes (user_id, review_id, created_at) values (2, 22, now());
insert into review_likes (user_id, review_id, created_at) values (3, 22, now());
insert into review_likes (user_id, review_id, created_at) values (1, 23, now());
insert into review_likes (user_id, review_id, created_at) values (3, 2, now());
insert into review_likes (user_id, review_id, created_at) values (5, 2, now());
insert into review_likes (user_id, review_id, created_at) values (2, 2, now());
insert into review_likes (user_id, review_id, created_at) values (3, 1, now());
insert into review_likes (user_id, review_id, created_at) values (4, 5, now());

-- follows
insert into follows (follower_id, followed_id, created_at) values (1, 2, now());
insert into follows (follower_id, followed_id, created_at) values (1, 3, now());
insert into follows (follower_id, followed_id, created_at) values (1, 4, now());
insert into follows (follower_id, followed_id, created_at) values (1, 5, now());
insert into follows (follower_id, followed_id, created_at) values (1, 6, now());
insert into follows (follower_id, followed_id, created_at) values (1, 7, now());
insert into follows (follower_id, followed_id, created_at) values (1, 8, now());
insert into follows (follower_id, followed_id, created_at) values (2, 1, now());
insert into follows (follower_id, followed_id, created_at) values (3, 1, now());
insert into follows (follower_id, followed_id, created_at) values (4, 1, now());
insert into follows (follower_id, followed_id, created_at) values (5, 1, now());
insert into follows (follower_id, followed_id, created_at) values (6, 1, now());
insert into follows (follower_id, followed_id, created_at) values (7, 1, now());
insert into follows (follower_id, followed_id, created_at) values (2, 3, now());
insert into follows (follower_id, followed_id, created_at) values (3, 2, now());
insert into follows (follower_id, followed_id, created_at) values (4, 2, now());
insert into follows (follower_id, followed_id, created_at) values (5, 2, now());
insert into follows (follower_id, followed_id, created_at) values (6, 2, now());
insert into follows (follower_id, followed_id, created_at) values (7, 4, now());
insert into follows (follower_id, followed_id, created_at) values (8, 3, now());
insert into follows (follower_id, followed_id, created_at) values (2, 4, now());

-- user_books
insert into user_books (user_id, book_id, created_at) values (1, 1, timestamp '2026-01-01 10:00:00' + interval '0 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 2, timestamp '2026-01-01 10:00:00' + interval '1 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 3, timestamp '2026-01-01 10:00:00' + interval '2 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 4, timestamp '2026-01-01 10:00:00' + interval '3 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 5, timestamp '2026-01-01 10:00:00' + interval '4 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 6, timestamp '2026-01-01 10:00:00' + interval '5 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 7, timestamp '2026-01-01 10:00:00' + interval '6 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 8, timestamp '2026-01-01 10:00:00' + interval '7 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 9, timestamp '2026-01-01 10:00:00' + interval '8 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 10, timestamp '2026-01-01 10:00:00' + interval '9 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 11, timestamp '2026-01-01 10:00:00' + interval '10 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 12, timestamp '2026-01-01 10:00:00' + interval '11 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 13, timestamp '2026-01-01 10:00:00' + interval '12 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 14, timestamp '2026-01-01 10:00:00' + interval '13 minutes');
insert into user_books (user_id, book_id, created_at) values (1, 15, timestamp '2026-01-01 10:00:00' + interval '14 minutes');
insert into user_books (user_id, book_id, created_at) values (2, 1, timestamp '2026-01-01 10:00:00' + interval '15 minutes');
insert into user_books (user_id, book_id, created_at) values (2, 2, timestamp '2026-01-01 10:00:00' + interval '16 minutes');
insert into user_books (user_id, book_id, created_at) values (2, 3, timestamp '2026-01-01 10:00:00' + interval '17 minutes');
insert into user_books (user_id, book_id, created_at) values (2, 5, timestamp '2026-01-01 10:00:00' + interval '18 minutes');
insert into user_books (user_id, book_id, created_at) values (2, 6, timestamp '2026-01-01 10:00:00' + interval '19 minutes');
insert into user_books (user_id, book_id, created_at) values (2, 8, timestamp '2026-01-01 10:00:00' + interval '20 minutes');
insert into user_books (user_id, book_id, created_at) values (2, 18, timestamp '2026-01-01 10:00:00' + interval '21 minutes');
insert into user_books (user_id, book_id, created_at) values (3, 2, timestamp '2026-01-01 10:00:00' + interval '22 minutes');
insert into user_books (user_id, book_id, created_at) values (3, 3, timestamp '2026-01-01 10:00:00' + interval '23 minutes');
insert into user_books (user_id, book_id, created_at) values (3, 5, timestamp '2026-01-01 10:00:00' + interval '24 minutes');
insert into user_books (user_id, book_id, created_at) values (3, 10, timestamp '2026-01-01 10:00:00' + interval '25 minutes');
insert into user_books (user_id, book_id, created_at) values (3, 11, timestamp '2026-01-01 10:00:00' + interval '26 minutes');
insert into user_books (user_id, book_id, created_at) values (4, 2, timestamp '2026-01-01 10:00:00' + interval '27 minutes');
insert into user_books (user_id, book_id, created_at) values (4, 4, timestamp '2026-01-01 10:00:00' + interval '28 minutes');
insert into user_books (user_id, book_id, created_at) values (4, 7, timestamp '2026-01-01 10:00:00' + interval '29 minutes');
insert into user_books (user_id, book_id, created_at) values (4, 13, timestamp '2026-01-01 10:00:00' + interval '30 minutes');
insert into user_books (user_id, book_id, created_at) values (5, 3, timestamp '2026-01-01 10:00:00' + interval '31 minutes');
insert into user_books (user_id, book_id, created_at) values (5, 6, timestamp '2026-01-01 10:00:00' + interval '32 minutes');
insert into user_books (user_id, book_id, created_at) values (5, 8, timestamp '2026-01-01 10:00:00' + interval '33 minutes');
insert into user_books (user_id, book_id, created_at) values (5, 12, timestamp '2026-01-01 10:00:00' + interval '34 minutes');
insert into user_books (user_id, book_id, created_at) values (6, 3, timestamp '2026-01-01 10:00:00' + interval '35 minutes');
insert into user_books (user_id, book_id, created_at) values (6, 8, timestamp '2026-01-01 10:00:00' + interval '36 minutes');
insert into user_books (user_id, book_id, created_at) values (6, 14, timestamp '2026-01-01 10:00:00' + interval '37 minutes');
insert into user_books (user_id, book_id, created_at) values (7, 1, timestamp '2026-01-01 10:00:00' + interval '38 minutes');
insert into user_books (user_id, book_id, created_at) values (7, 4, timestamp '2026-01-01 10:00:00' + interval '39 minutes');
insert into user_books (user_id, book_id, created_at) values (7, 15, timestamp '2026-01-01 10:00:00' + interval '40 minutes');
insert into user_books (user_id, book_id, created_at) values (8, 1, timestamp '2026-01-01 10:00:00' + interval '41 minutes');
insert into user_books (user_id, book_id, created_at) values (8, 4, timestamp '2026-01-01 10:00:00' + interval '42 minutes');
insert into user_books (user_id, book_id, created_at) values (8, 17, timestamp '2026-01-01 10:00:00' + interval '43 minutes');

-- ajusta as sequências de id após inserir ids explícitos
select setval(pg_get_serial_sequence('users', 'id'), (select max(id) from users));
select setval(pg_get_serial_sequence('books', 'id'), (select max(id) from books));
select setval(pg_get_serial_sequence('reviews', 'id'), (select max(id) from reviews));

commit;
