# ReadTogether — Backend

API REST em **Spring Boot 3.4 / Java 17+ / PostgreSQL**, seguindo o contrato da documentação e os formatos consumidos pelo frontend (`prg04-read-together/frontend`).

## Requisitos
- JDK 17 ou superior
- Maven 3.9+ (ou a IDE IntelliJ, que já traz)
- **Nenhum banco instalado**: por padrão a API usa H2 em memória.

## 1. Rodar (modo desenvolvimento, sem banco externo)
```bash
cd backend
mvn spring-boot:run
```
(ou execute `ReadTogetherApplication` no IntelliJ). A API sobe em `http://localhost:8080/api`.

A cada inicialização o banco em memória é recriado e populado com os **mesmos dados dos mocks do frontend**
(8 leitores, 18 livros, 35 avaliações, curtidas, seguidores e bibliotecas).
Login de teste: `lucas@email.com` / `123456` (todos os usuários do seed usam a senha `123456`).
Os dados criados durante os testes somem ao parar a aplicação.

## 2. PostgreSQL (uso futuro, quando o banco estiver no ar)
- `database/schema.sql`: esquema completo (opcional; o perfil `postgres` já cria as tabelas via Hibernate).
- `database/seed.sql`: dados iniciais em SQL (requer `pgcrypto`; use `app.seed.enabled=false` se carregar por aqui).
- Para apontar a API ao Postgres, ajuste `src/main/resources/application-postgres.properties`
  (ou as variáveis `DB_URL`, `DB_USER`, `DB_PASSWORD`) e rode:
```bash
SPRING_PROFILES_ACTIVE=postgres mvn spring-boot:run     # Windows PowerShell: $env:SPRING_PROFILES_ACTIVE="postgres"
```
Sem o seed SQL, o `DataLoader` popula o banco vazio sozinho.

## 3. Conectar o frontend
Em `frontend/`, crie o arquivo `.env`:

```
VITE_USE_MOCKS=false
VITE_API_URL=http://localhost:8080/api
```
e rode `npm run dev` (porta 5173, já liberada no CORS).

## 4. Testar os endpoints
Com o backend no ar:
```bash
node scripts/test-api.mjs
# ou apontando para outra URL:
node scripts/test-api.mjs http://localhost:8080/api
```
Requer Node 18+ (o mesmo do frontend). Nenhuma dependência extra.

## Endpoints
| Método | Endpoint | Auth |
|---|---|---|
| POST | `/api/auth/login` | — |
| POST | `/api/users` | — |
| GET | `/api/users/username/{username}` (200 = em uso, 404 = livre) | — |
| GET | `/api/users?search=&page=&size=` | — |
| GET | `/api/users/{username}` · `/reviews` · `/following` | — |
| GET/PUT | `/api/users/me` | ✔ |
| GET | `/api/users/me/reviews` | ✔ |
| GET | `/api/users/me/books` | ✔ |
| PUT/DELETE | `/api/users/me/books/{bookId}` | ✔ |
| POST/DELETE | `/api/users/{userId}/follow` | ✔ |
| GET | `/api/books?search=&category=&sort=&page=&size=` | — |
| GET | `/api/books/{id}` · `/api/books/{id}/reviews` | — |
| POST | `/api/books/{id}/reviews` | ✔ |
| GET | `/api/reviews?page=&size=` | — |
| PUT/DELETE | `/api/reviews/{id}` (somente o dono → 403 caso contrário) | ✔ |
| POST/DELETE | `/api/reviews/{id}/likes` | ✔ |
| GET | `/api/stats` (extra usado na página Início) | — |

Autenticação: JWT no header `Authorization: Bearer <token>`. Endpoints de leitura são públicos, mas com token a resposta é personalizada (`inLibrary`, `userReview`, `likedByCurrentUser`, `followedByCurrentUser`).
Erros: `{ status, error, message, timestamp }` — o frontend exibe `message`.
Listagens paginadas: `{ content, number, size, totalElements, totalPages }`.

## Estrutura
```
src/main/java/com/readtogether/
├── controller/   endpoints REST (sem regra de negócio)
├── service/      regras de negócio + Mapper (entidade → DTO)
├── repository/   Spring Data JPA
├── model/        User, Book, UserBook, Review, Follow, ReviewLike
├── dto/          entrada e saída da API (records)
├── security/     JWT (JwtService, JwtAuthFilter)
├── exception/    ApiException + tratamento global de erros
└── config/       SecurityConfig (CORS, rotas), DataLoader (seed)
src/main/resources/seed/seed.json   dados iniciais (copiados dos mocks)
database/schema.sql, seed.sql       scripts PostgreSQL para uso futuro
```

## Campos além da documentação (exigidos pelo frontend)
- `Book`: `year`, `pages`, `categories` (tabela `book_categories`).
- `User`: `avatarUrl` (sempre nulo por enquanto).
- Respostas de livro/usuário/avaliação incluem contadores (`reviewsCount`, `followersCount`, `likesCount`...).
- Endpoint extra `GET /api/stats`.
