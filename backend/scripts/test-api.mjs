#!/usr/bin/env node
/**
 * Teste de ponta a ponta dos endpoints do ReadTogether.
 * Sem dependências: usa o fetch nativo do Node 18+.
 *
 * Uso:   node scripts/test-api.mjs [URL_BASE]      (padrão: http://localhost:8080/api)
 *
 * Pré-requisito: backend no ar com os dados iniciais (seed) carregados
 * (usuário lucas@email.com / 123456 etc.). O teste cria um usuário novo a cada execução
 * e apaga as avaliações que criou; não altera os dados do seed.
 */
const BASE = (process.argv[2] || process.env.API_URL || 'http://localhost:8080/api').replace(/\/$/, '');

let passed = 0;
let failed = 0;
const failures = [];

const C = { g: '\x1b[32m', r: '\x1b[31m', d: '\x1b[2m', b: '\x1b[1m', x: '\x1b[0m' };

async function call(method, path, { body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  return { status: res.status, data };
}

function check(name, cond, extra = '') {
  if (cond) {
    passed++;
    console.log(`  ${C.g}✔${C.x} ${name}`);
  } else {
    failed++;
    failures.push(name);
    console.log(`  ${C.r}✘ ${name}${C.x} ${C.d}${extra}${C.x}`);
  }
}
const expectStatus = (name, res, status) =>
  check(name, res.status === status, `(esperado ${status}, recebido ${res.status}: ${JSON.stringify(res.data)})`);
const section = (t) => console.log(`\n${C.b}${t}${C.x}`);

async function main() {
  console.log(`${C.b}ReadTogether — teste da API em ${BASE}${C.x}`);
  const suffix = Date.now().toString(36).slice(-6);
  const me = { name: 'Teste Automático', username: `teste_${suffix}`, email: `teste_${suffix}@email.com`, password: 'senha123' };

  // ---------------------------------------------------------------- livros (público)
  section('Livros (público)');
  let r = await call('GET', '/books?page=0&size=8');
  expectStatus('GET /books', r, 200);
  check('resposta paginada (content, number, size, totalElements, totalPages)',
    r.data && Array.isArray(r.data.content) && ['number', 'size', 'totalElements', 'totalPages'].every((k) => k in r.data));
  check('livros vêm com averageRating, reviewsCount, readersCount, inLibrary, categories',
    r.data.content.length > 0 && ['averageRating', 'reviewsCount', 'readersCount', 'inLibrary', 'categories', 'coverUrl'].every((k) => k in r.data.content[0]));
  check('size=8 respeitado', r.data.content.length <= 8 && r.data.size === 8);
  const firstBook = r.data.content[0];

  r = await call('GET', '/books?search=camus');
  check('busca por autor ("camus")', r.status === 200 && r.data.content.length >= 1 && r.data.content.every((b) => b.author.toLowerCase().includes('camus')));
  r = await call('GET', '/books?search=casmurro');
  check('busca por título ("casmurro")', r.status === 200 && r.data.content.some((b) => b.title === 'Dom Casmurro'));
  r = await call('GET', '/books?category=Sci-Fi');
  check('filtro por categoria (Sci-Fi)', r.status === 200 && r.data.content.length >= 1 && r.data.content.every((b) => b.categories.includes('Sci-Fi')));
  r = await call('GET', '/books?sort=averageRating,desc&size=30');
  const avgs = r.data.content.map((b) => b.averageRating);
  check('ordenação por nota média (desc)', r.status === 200 && avgs.every((v, i) => i === 0 || avgs[i - 1] >= v), JSON.stringify(avgs));
  r = await call('GET', '/books?sort=title,asc&size=30');
  const titles = r.data.content.map((b) => b.title);
  check('ordenação por título (A–Z)', r.status === 200 && titles.length > 1, titles.join(', '));
  r = await call('GET', '/books?sort=createdAt,desc&size=30');
  const dates = r.data.content.map((b) => b.createdAt);
  check('ordenação por mais recentes', r.status === 200 && dates.every((v, i) => i === 0 || dates[i - 1] >= v));

  r = await call('GET', `/books/${firstBook.id}`);
  expectStatus('GET /books/{id}', r, 200);
  check('detalhe traz userReview = null para visitante', r.data && r.data.userReview === null && r.data.inLibrary === false);
  r = await call('GET', '/books/999999');
  expectStatus('GET /books/{id} inexistente → 404', r, 404);
  check('erro traz o campo "message"', typeof r.data?.message === 'string');

  r = await call('GET', '/stats');
  check('GET /stats', r.status === 200 && r.data.books > 0 && r.data.readers > 0 && r.data.reviews > 0);

  // ---------------------------------------------------------------- avaliações (público)
  section('Avaliações (público)');
  r = await call('GET', '/reviews?page=0&size=5');
  expectStatus('GET /reviews (recentes)', r, 200);
  const rv = r.data.content[0];
  check('avaliação traz user, book, rating, likesCount, likedByCurrentUser',
    rv && rv.user?.username && rv.book?.title && 'rating' in rv && 'likesCount' in rv && 'likedByCurrentUser' in rv);
  check('não expõe senha/e-mail do autor', rv && !('password' in rv.user) && !('email' in rv.user));
  r = await call('GET', '/books/2/reviews?page=0&size=5');
  check('GET /books/{id}/reviews', r.status === 200 && r.data.content.every((x) => x.bookId === 2));
  r = await call('GET', '/users/lucasmendes/reviews?page=0&size=5');
  check('GET /users/{username}/reviews', r.status === 200 && r.data.content.every((x) => x.user.username === 'lucasmendes'));

  // ---------------------------------------------------------------- cadastro
  section('Cadastro');
  r = await call('GET', `/users/username/${me.username}`);
  expectStatus('username livre → 404', r, 404);
  r = await call('POST', '/users', { body: { ...me } });
  expectStatus('POST /users', r, 201);
  check('usuário criado sem senha', r.data && !('password' in r.data) && r.data.username === me.username);
  const myId = r.data?.id;
  r = await call('GET', `/users/username/${me.username}`);
  expectStatus('username agora em uso → 200', r, 200);
  r = await call('POST', '/users', { body: { ...me, email: `outro_${suffix}@email.com` } });
  expectStatus('username duplicado → 409', r, 409);
  r = await call('POST', '/users', { body: { ...me, username: `outro_${suffix}` } });
  expectStatus('e-mail duplicado → 409', r, 409);
  r = await call('POST', '/users', { body: { name: 'A', username: 'x', email: 'invalido', password: '1' } });
  expectStatus('dados inválidos → 400', r, 400);
  check('400 traz "message"', typeof r.data?.message === 'string' && r.data.message.length > 0);

  // ---------------------------------------------------------------- login
  section('Login e sessão');
  r = await call('POST', '/auth/login', { body: { email: me.email, password: 'errada' } });
  expectStatus('senha errada → 401', r, 401);
  r = await call('POST', '/auth/login', { body: { email: me.email, password: me.password } });
  expectStatus('POST /auth/login', r, 200);
  check('retorna { user, token }', !!r.data?.token && r.data?.user?.username === me.username && r.data.user.email === me.email);
  const token = r.data?.token;

  r = await call('GET', '/users/me');
  expectStatus('GET /users/me sem token → 401', r, 401);
  r = await call('GET', '/users/me', { token: 'token.invalido.aqui' });
  expectStatus('GET /users/me com token inválido → 401', r, 401);
  r = await call('GET', '/users/me', { token });
  check('GET /users/me', r.status === 200 && r.data.id === myId && r.data.email === me.email, JSON.stringify(r.data));
  r = await call('POST', '/books/1/reviews', { body: { rating: 5, comment: 'x' } });
  expectStatus('avaliar sem login → 401', r, 401);
  r = await call('POST', '/reviews/10/likes');
  expectStatus('curtir sem login → 401', r, 401);

  // ---------------------------------------------------------------- perfil
  section('Perfil');
  r = await call('PUT', '/users/me', { token, body: { name: 'Teste Editado', bio: 'Minha bio de teste.' } });
  check('PUT /users/me', r.status === 200 && r.data.name === 'Teste Editado' && r.data.bio === 'Minha bio de teste.');
  r = await call('PUT', '/users/me', { token, body: { name: '', bio: '' } });
  expectStatus('PUT /users/me inválido → 400', r, 400);
  r = await call('GET', `/users/${me.username}`);
  check('GET /users/{username} (público)', r.status === 200 && r.data.name === 'Teste Editado' && !('email' in r.data));
  r = await call('GET', '/users/naoexiste_zzz');
  expectStatus('perfil inexistente → 404', r, 404);
  r = await call('GET', '/users?search=mariana&page=0&size=6');
  check('GET /users?search= (paginado)', r.status === 200 && r.data.content.some((u) => u.username === 'mariana_silva'));

  // ---------------------------------------------------------------- biblioteca
  section('Biblioteca');
  r = await call('GET', '/users/me/books', { token });
  check('biblioteca começa vazia', r.status === 200 && r.data.totalElements === 0);
  r = await call('PUT', '/users/me/books/1', { token });
  check('PUT /users/me/books/1 (adicionar)', r.status === 200 && r.data.inLibrary === true);
  r = await call('PUT', '/users/me/books/1', { token });
  check('adicionar de novo é idempotente', r.status === 200);
  r = await call('PUT', '/users/me/books/2', { token });
  r = await call('GET', '/users/me/books?page=0&size=12', { token });
  check('GET /users/me/books (2 livros)', r.status === 200 && r.data.totalElements === 2 && r.data.content.every((b) => b.inLibrary));
  r = await call('GET', '/books/1', { token });
  check('detalhe do livro reflete inLibrary=true', r.data.inLibrary === true);
  r = await call('DELETE', '/users/me/books/2', { token });
  check('DELETE /users/me/books/2 (remover)', r.status === 200 && r.data.inLibrary === false);
  r = await call('GET', '/users/me/books', { token });
  check('biblioteca com 1 livro', r.data.totalElements === 1);
  r = await call('PUT', '/users/me/books/999999', { token });
  expectStatus('adicionar livro inexistente → 404', r, 404);

  // ---------------------------------------------------------------- minhas avaliações
  section('Avaliações (escrita)');
  r = await call('POST', '/books/1/reviews', { token, body: { rating: 0, comment: 'nota inválida' } });
  expectStatus('nota 0 → 400', r, 400);
  r = await call('POST', '/books/1/reviews', { token, body: { rating: 6, comment: 'nota inválida' } });
  expectStatus('nota 6 → 400', r, 400);
  r = await call('POST', '/books/1/reviews', { token, body: { rating: 5, comment: 'Excelente leitura!' } });
  expectStatus('POST /books/1/reviews', r, 201);
  const reviewId = r.data?.id;
  check('review criada pertence ao usuário', r.data?.user?.username === me.username && r.data.rating === 5 && r.data.likesCount === 0);
  r = await call('POST', '/books/1/reviews', { token, body: { rating: 4, comment: 'segunda' } });
  expectStatus('segunda avaliação do mesmo livro → 409', r, 409);
  r = await call('POST', '/books/999999/reviews', { token, body: { rating: 4, comment: 'x' } });
  expectStatus('avaliar livro inexistente → 404', r, 404);
  r = await call('GET', '/books/1', { token });
  check('detalhe traz userReview do usuário', r.data.userReview?.id === reviewId && r.data.userReview.rating === 5);
  r = await call('PUT', `/reviews/${reviewId}`, { token, body: { rating: 3, comment: 'Reavaliei: foi ok.' } });
  check('PUT /reviews/{id} (dono)', r.status === 200 && r.data.rating === 3 && r.data.comment === 'Reavaliei: foi ok.');
  r = await call('GET', '/users/me/reviews?page=0&size=5', { token });
  check('GET /users/me/reviews', r.status === 200 && r.data.totalElements === 1 && r.data.content[0].id === reviewId);

  // ---------------------------------------------------------------- permissões
  section('Permissões (dono do conteúdo)');
  const lucas = await call('POST', '/auth/login', { body: { email: 'lucas@email.com', password: '123456' } });
  check('login do usuário seed (lucas@email.com)', lucas.status === 200 && !!lucas.data?.token, JSON.stringify(lucas.data));
  const lucasToken = lucas.data?.token;
  r = await call('PUT', `/reviews/${reviewId}`, { token: lucasToken, body: { rating: 1, comment: 'invasão' } });
  expectStatus('editar avaliação de outro → 403', r, 403);
  r = await call('DELETE', `/reviews/${reviewId}`, { token: lucasToken });
  expectStatus('excluir avaliação de outro → 403', r, 403);
  r = await call('PUT', '/reviews/999999', { token, body: { rating: 3, comment: 'x' } });
  expectStatus('editar avaliação inexistente → 404', r, 404);

  // ---------------------------------------------------------------- curtidas
  section('Curtidas');
  const before = (await call('GET', '/books/2/reviews?size=20', { token })).data.content.find((x) => x.id === 10);
  check('review 10 existe (seed)', !!before);
  r = await call('POST', '/reviews/10/likes', { token });
  check('POST /reviews/10/likes', r.status === 200 && r.data.likedByCurrentUser === true && r.data.likesCount === before.likesCount + 1, JSON.stringify(r.data));
  r = await call('POST', '/reviews/10/likes', { token });
  check('curtir duas vezes não duplica', r.status === 200 && r.data.likesCount === before.likesCount + 1);
  r = await call('DELETE', '/reviews/10/likes', { token });
  check('DELETE /reviews/10/likes', r.status === 200 && r.data.likedByCurrentUser === false && r.data.likesCount === before.likesCount);
  r = await call('POST', `/reviews/${reviewId}/likes`, { token });
  expectStatus('curtir a própria avaliação → 400', r, 400);

  // ---------------------------------------------------------------- seguir
  section('Seguir');
  const mariana = (await call('GET', '/users/mariana_silva', { token })).data;
  check('perfil de outro mostra followedByCurrentUser=false', mariana?.followedByCurrentUser === false);
  r = await call('POST', `/users/${mariana.id}/follow`, { token });
  check('POST /users/{id}/follow', r.status === 200 && r.data.followedByCurrentUser === true && r.data.followersCount === mariana.followersCount + 1);
  r = await call('POST', `/users/${mariana.id}/follow`, { token });
  check('seguir duas vezes é idempotente', r.status === 200 && r.data.followersCount === mariana.followersCount + 1);
  r = await call('GET', `/users/${me.username}/following`, { token });
  check('GET /users/{username}/following', r.status === 200 && r.data.totalElements === 1 && r.data.content[0].username === 'mariana_silva');
  r = await call('GET', `/users/${me.username}`);
  check('followingCount refletido no perfil', r.data.followingCount === 1);
  r = await call('POST', `/users/${myId}/follow`, { token });
  expectStatus('seguir a si mesmo → 400', r, 400);
  r = await call('POST', '/users/999999/follow', { token });
  expectStatus('seguir usuário inexistente → 404', r, 404);
  r = await call('DELETE', `/users/${mariana.id}/follow`, { token });
  check('DELETE /users/{id}/follow', r.status === 200 && r.data.followedByCurrentUser === false && r.data.followersCount === mariana.followersCount);

  // ---------------------------------------------------------------- limpeza
  section('Exclusão');
  r = await call('DELETE', `/reviews/${reviewId}`, { token });
  expectStatus('DELETE /reviews/{id} (dono) → 204', r, 204);
  r = await call('GET', '/books/1', { token });
  check('userReview volta a ser null', r.data.userReview === null);
  r = await call('DELETE', `/reviews/${reviewId}`, { token });
  expectStatus('excluir de novo → 404', r, 404);
  await call('DELETE', '/users/me/books/1', { token });

  // ---------------------------------------------------------------- resultado
  console.log(`\n${C.b}Resultado:${C.x} ${C.g}${passed} ok${C.x}, ${failed ? C.r : C.g}${failed} falha(s)${C.x}`);
  if (failed) {
    console.log(failures.map((f) => `  - ${f}`).join('\n'));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`\n${C.r}Não foi possível executar os testes: ${err.message}${C.x}`);
  console.error(`Verifique se o backend está no ar em ${BASE} (cause: ${err.cause?.code || err.cause?.message || 'n/d'}).`);
  process.exit(2);
});
