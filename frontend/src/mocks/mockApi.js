// Simula a API REST do ReadTogether (mesmos nomes/formatos dos endpoints da documentação).
// Só os arquivos de src/services/ importam este módulo; páginas e componentes nunca.
import { getDb, saveDb, nextId, paginate, bookDTO, userDTO, reviewDTO } from './db';
import { getStoredAuth } from '../services/authStorage';

const db = getDb();
const delay = (ms = 220) => new Promise((resolve) => setTimeout(resolve, ms));
const now = () => new Date().toISOString();

function fail(status, message) {
  const err = new Error(message);
  err.status = status;
  throw err;
}
const me = () => getStoredAuth()?.user?.id ?? null;
function requireMe() {
  const id = me();
  if (!id || !db.users.some((u) => u.id === id)) fail(401, 'Faça login para continuar.');
  return id;
}
const normalize = (s = '') => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const findBook = (id) => db.books.find((b) => b.id === Number(id)) || fail(404, 'Livro não encontrado.');
const findReview = (id) => db.reviews.find((r) => r.id === Number(id)) || fail(404, 'Avaliação não encontrada.');
const findUserByUsername = (username) =>
  db.users.find((u) => u.username === String(username).toLowerCase()) || fail(404, 'Leitor não encontrado.');
const byNewest = (a, b) => (a.createdAt < b.createdAt ? 1 : -1);

// ---------- Autenticação / Usuários ----------
export async function login({ email, password }) {
  await delay();
  const u = db.users.find((x) => x.email === String(email).trim().toLowerCase());
  if (!u || u.password !== password) fail(401, 'E-mail ou senha incorretos.');
  return { user: { ...userDTO(u, u.id), email: u.email }, token: `mock-token-${u.id}` };
}

export async function register({ name, username, email, password }) {
  await delay();
  const uname = String(username).trim().toLowerCase();
  const mail = String(email).trim().toLowerCase();
  if (db.users.some((u) => u.username === uname)) fail(409, 'Este nome de usuário já está em uso.');
  if (db.users.some((u) => u.email === mail)) fail(409, 'Este e-mail já está cadastrado.');
  const user = { id: nextId('user'), name: name.trim(), username: uname, email: mail, password, bio: '', avatarUrl: null, createdAt: now() };
  db.users.push(user);
  saveDb();
  return userDTO(user, user.id);
}

export async function usernameAvailable(username) {
  await delay(150);
  return !db.users.some((u) => u.username === String(username).trim().toLowerCase());
}

export async function getMe() {
  await delay();
  const u = db.users.find((x) => x.id === requireMe());
  return { ...userDTO(u, u.id), email: u.email };
}

export async function updateMe({ name, bio }) {
  await delay();
  const u = db.users.find((x) => x.id === requireMe());
  if (!name || name.trim().length < 2) fail(400, 'Informe um nome de exibição com pelo menos 2 caracteres.');
  u.name = name.trim();
  u.bio = (bio || '').trim();
  saveDb();
  return { ...userDTO(u, u.id), email: u.email };
}

export async function getUserByUsername(username) {
  await delay();
  return userDTO(findUserByUsername(username), me());
}

export async function getUsers({ page = 0, size = 10, search = '' } = {}) {
  await delay();
  const term = normalize(search);
  const list = db.users.filter((u) => !term || normalize(`${u.name} ${u.username}`).includes(term));
  const result = paginate(list, page, size);
  return { ...result, content: result.content.map((u) => userDTO(u, me())) };
}

export async function getFollowing(username, { page = 0, size = 10 } = {}) {
  await delay();
  const user = findUserByUsername(username);
  const list = db.follows
    .filter((f) => f.followerId === user.id)
    .map((f) => db.users.find((u) => u.id === f.followedId))
    .filter(Boolean);
  const result = paginate(list, page, size);
  return { ...result, content: result.content.map((u) => userDTO(u, me())) };
}

export async function followUser(userId) {
  await delay(150);
  const meId = requireMe();
  const target = db.users.find((u) => u.id === Number(userId)) || fail(404, 'Leitor não encontrado.');
  if (target.id === meId) fail(400, 'Você não pode seguir a si mesmo.');
  if (!db.follows.some((f) => f.followerId === meId && f.followedId === target.id)) {
    db.follows.push({ followerId: meId, followedId: target.id });
    saveDb();
  }
  return userDTO(target, meId);
}

export async function unfollowUser(userId) {
  await delay(150);
  const meId = requireMe();
  const target = db.users.find((u) => u.id === Number(userId)) || fail(404, 'Leitor não encontrado.');
  db.follows = db.follows.filter((f) => !(f.followerId === meId && f.followedId === target.id));
  saveDb();
  return userDTO(target, meId);
}

// ---------- Livros ----------
export async function getBooks({ page = 0, size = 12, search = '', category = '', sort = 'createdAt,desc' } = {}) {
  await delay();
  const term = normalize(search);
  const list = db.books
    .filter((b) => !term || normalize(`${b.title} ${b.author} ${b.isbn}`).includes(term))
    .filter((b) => !category || b.categories.includes(category))
    .map((b) => bookDTO(b, me()));

  const [field, dir] = sort.split(',');
  const sign = dir === 'asc' ? 1 : -1;
  list.sort((a, b) => {
    if (field === 'title') return sign * a.title.localeCompare(b.title, 'pt-BR');
    if (field === 'averageRating') return sign * (a.averageRating - b.averageRating) || b.reviewsCount - a.reviewsCount;
    return sign * (a.createdAt < b.createdAt ? -1 : 1);
  });
  return paginate(list, page, size);
}

export async function getBookById(id) {
  await delay();
  return bookDTO(findBook(id), me());
}

export async function getSiteStats() {
  await delay(100);
  return { books: db.books.length, readers: db.users.length, reviews: db.reviews.length };
}

// ---------- Biblioteca ----------
export async function getMyLibrary({ page = 0, size = 12 } = {}) {
  await delay();
  const meId = requireMe();
  const list = db.library
    .filter((l) => l.userId === meId)
    .sort(byNewest)
    .map((l) => db.books.find((b) => b.id === l.bookId))
    .filter(Boolean)
    .map((b) => bookDTO(b, meId));
  return paginate(list, page, size);
}

export async function addToLibrary(bookId) {
  await delay(150);
  const meId = requireMe();
  const book = findBook(bookId);
  if (!db.library.some((l) => l.userId === meId && l.bookId === book.id)) {
    db.library.push({ userId: meId, bookId: book.id, createdAt: now() });
    saveDb();
  }
  return bookDTO(book, meId);
}

export async function removeFromLibrary(bookId) {
  await delay(150);
  const meId = requireMe();
  const book = findBook(bookId);
  db.library = db.library.filter((l) => !(l.userId === meId && l.bookId === book.id));
  saveDb();
  return bookDTO(book, meId);
}

// ---------- Avaliações ----------
const reviewsPage = (list, { page = 0, size = 10 } = {}) => {
  const result = paginate([...list].sort(byNewest), page, size);
  return { ...result, content: result.content.map((r) => reviewDTO(r, me())) };
};

export async function getRecentReviews(params) {
  await delay();
  return reviewsPage(db.reviews, params);
}

export async function getBookReviews(bookId, params) {
  await delay();
  const book = findBook(bookId);
  return reviewsPage(db.reviews.filter((r) => r.bookId === book.id), params);
}

export async function getMyReviews(params) {
  await delay();
  const meId = requireMe();
  return reviewsPage(db.reviews.filter((r) => r.userId === meId), params);
}

export async function getUserReviews(username, params) {
  await delay();
  const user = findUserByUsername(username);
  return reviewsPage(db.reviews.filter((r) => r.userId === user.id), params);
}

function validateReview({ rating, comment }) {
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) fail(400, 'A nota deve ser de 1 a 5 estrelas.');
  if ((comment || '').length > 1000) fail(400, 'O comentário pode ter no máximo 1000 caracteres.');
}

export async function createReview(bookId, { rating, comment }) {
  await delay();
  const meId = requireMe();
  const book = findBook(bookId);
  validateReview({ rating, comment });
  if (db.reviews.some((r) => r.userId === meId && r.bookId === book.id)) {
    fail(409, 'Você já avaliou este livro. Edite a avaliação existente.');
  }
  const review = { id: nextId('review'), userId: meId, bookId: book.id, rating, comment: (comment || '').trim(), createdAt: now(), updatedAt: now() };
  db.reviews.push(review);
  saveDb();
  return reviewDTO(review, meId);
}

export async function updateReview(reviewId, { rating, comment }) {
  await delay();
  const meId = requireMe();
  const review = findReview(reviewId);
  if (review.userId !== meId) fail(403, 'Você só pode editar as suas próprias avaliações.');
  validateReview({ rating, comment });
  review.rating = rating;
  review.comment = (comment || '').trim();
  review.updatedAt = now();
  saveDb();
  return reviewDTO(review, meId);
}

export async function deleteReview(reviewId) {
  await delay();
  const meId = requireMe();
  const review = findReview(reviewId);
  if (review.userId !== meId) fail(403, 'Você só pode excluir as suas próprias avaliações.');
  db.reviews = db.reviews.filter((r) => r.id !== review.id);
  db.likes = db.likes.filter((l) => l.reviewId !== review.id);
  saveDb();
}

export async function likeReview(reviewId) {
  await delay(120);
  const meId = requireMe();
  const review = findReview(reviewId);
  if (review.userId === meId) fail(400, 'Você não pode curtir a sua própria avaliação.');
  if (!db.likes.some((l) => l.userId === meId && l.reviewId === review.id)) {
    db.likes.push({ userId: meId, reviewId: review.id });
    saveDb();
  }
  return reviewDTO(review, meId);
}

export async function unlikeReview(reviewId) {
  await delay(120);
  const meId = requireMe();
  const review = findReview(reviewId);
  db.likes = db.likes.filter((l) => !(l.userId === meId && l.reviewId === review.id));
  saveDb();
  return reviewDTO(review, meId);
}
