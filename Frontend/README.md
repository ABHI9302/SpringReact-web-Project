# Shopsy - React + Tailwind Frontend (for a Spring Boot backend)

See `docs/Shopsy-SpringBoot-Backend-Guide.pdf` for the full Spring Boot code.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
```
Requires Node.js 18+.

## Connecting your Spring Boot backend
In development, Vite forwards every `/api/*` request to `http://localhost:8080`
(change the port in `vite.config.js` if yours differs). No CORS setup is needed in dev.
For production, set `VITE_API_URL=https://your-backend-url` and allow that frontend origin in Spring CORS.

### Endpoints the frontend expects
| Method | URL | Auth | Body | Response |
|---|---|---|---|---|
| POST | `/api/auth/register` | no | `{ name, email, password }` | `{ token, user:{id,name,email} }` |
| POST | `/api/auth/login` | no | `{ email, password }` | `{ token, user:{id,name,email} }` |
| GET | `/api/products` | no | - | JSON array of products |
| POST | `/api/orders` | yes (`Authorization: Bearer <token>`) | `{ name, email, address, productId }` | created order with `id` |

Errors: return JSON `{ "message": "..." }`; the forms show it to the user.
Product `img` is only a file name (p-1, p-2, p-3, p-4, p-5, p-7, p-9 `.jpg`).

The complete Spring Boot + JWT code is in `docs/Shopsy-SpringBoot-Backend-Guide.pdf`.

If the backend is not running, the page shows sample products so it never breaks.

## Project structure
```
src/
├── api/api.js          fetch helper (edit endpoints here)
├── components/         Navbar, Hero, Category, Products, Popup, Footer ...
└── assets/             images
```
# Springboot-React.js-ShopingWeb-Full-stack
# SpringBoot-React.js-Shoping-Web
