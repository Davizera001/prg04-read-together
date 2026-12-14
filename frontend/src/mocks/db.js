import { seedUsers } from './users';
import { seedBooks } from './books';
import { seedReviews, seedLikes, seedFollows, seedLibrary } from './reviews';

// "Banco de dados" em memória, persistido no localStorage para sobreviver a F5.
// Para voltar aos dados originais: localStorage.removeItem('readtogether:mockdb:v1') e recarregue.
const KEY = 'readtogether:mockdb:v1';

function buildSeed() {
  return {
    users: seedUsers.map((u) => ({ ...u })),
    books: seedBooks.map((b) => ({ ...b })),
    reviews: seedReviews.map(([id, userId, bookId, rating, comment, createdAt]) => ({
      id, userId, bookId, rating, comment, createdAt, updatedAt: createdAt,
    })),
    likes: seedLikes.map(([userId, reviewId]) => ({ userId, reviewId })),
    follows: seedFollows.map(([followerId, followedId]) => ({ followerId, followedId })),
    library: seedLibrary.map(([userId, bookId], i) => ({
      userId, bookId, createdAt: new Date(2026, 0, 1, 10, i).toISOString(),
    })),
    seq: { user: 100, review: 1000 },
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignora */ }
  return buildSeed();
}

const db = load();
export const getDb = () => db;
export const nextId = (kind) => (db.seq[kind] += 1);
export function saveDb() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* ignora */ }
}

// ---------- Paginação no formato do Spring Data (Page) ----------
export function paginate(list, page = 0, size = 10) {
  const p = Math.max(0, Number(page) || 0);
  const s = Math.max(1, Number(size) || 10);
  return {
    content: list.slice(p * s, p * s + s),
    number: p,
    size: s,
    totalElements: list.length,
    totalPages: Math.ceil(list.length / s),
  };
}

// ---------- Conversão para DTOs (o que a API devolverá) ----------
export function bookDTO(book, meId) {
  const reviews = db.reviews.filter((r) => r.bookId === book.id);
  const average = reviews.length
    ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10
    : 0;
  const mine = meId ? reviews.find((r) => r.userId === meId) : null;
  return {
    ...book,
    averageRating: average,
    reviewsCount: reviews.length,
    readersCount: db.library.filter((l) => l.bookId === book.id).length,
    inLibrary: !!meId && db.library.some((l) => l.userId === meId && l.bookId === book.id),
    userReview: mine ? { id: mine.id, rating: mine.rating, comment: mine.comment } : null,
  };
}

export const userSummary = (u) => ({
  id: u.id, username: u.username, name: u.name, avatarUrl: u.avatarUrl || null, createdAt: u.createdAt,
});

export function userDTO(u, meId) {
  return {
    ...userSummary(u),
    bio: u.bio || '',
    booksCount: db.library.filter((l) => l.userId === u.id).length,
    reviewsCount: db.reviews.filter((r) => r.userId === u.id).length,
    followingCount: db.follows.filter((f) => f.followerId === u.id).length,
    followersCount: db.follows.filter((f) => f.followedId === u.id).length,
    followedByCurrentUser: !!meId && db.follows.some((f) => f.followerId === meId && f.followedId === u.id),
  };
}

export function reviewDTO(r, meId) {
  const user = db.users.find((u) => u.id === r.userId);
  const book = db.books.find((b) => b.id === r.bookId);
  return {
    id: r.id,
    user: userSummary(user),
    bookId: r.bookId,
    book: { id: book.id, title: book.title, author: book.author, coverUrl: book.coverUrl },
    rating: r.rating,
    comment: r.comment,
    likesCount: db.likes.filter((l) => l.reviewId === r.id).length,
    likedByCurrentUser: !!meId && db.likes.some((l) => l.reviewId === r.id && l.userId === meId),
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
  };
}
