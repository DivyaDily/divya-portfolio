<<<<<<< HEAD
# Divya P - Full-Stack Portfolio (Production Deployment Guide)

Portfolio built with:
- Frontend: React + Vite + Tailwind + Framer Motion (`client`)
- Backend: Node.js + Express + Mongoose (`server`)
- Database: MongoDB Atlas

---

## 1) Project structure

- `client` - frontend app
- `server` - backend REST API
- `render.yaml` - Render deployment blueprint

---

## 2) Environment variables

### Frontend (`client/.env`)

Use this in local dev:

```env
VITE_API_BASE_URL=http://localhost:5000
```

For Vercel production, set:

```env
VITE_API_BASE_URL=https://your-render-service.onrender.com
```

### Backend (`server/.env`)

Use this in local dev:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_ORIGIN=http://localhost:5173
```

For Render production, set:

```env
PORT=10000
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_ORIGIN=https://your-vercel-domain.vercel.app
```

If you have multiple frontend domains, separate with commas:

```env
CLIENT_ORIGIN=https://your-vercel-domain.vercel.app,https://www.yourcustomdomain.com
```

---

## 3) MongoDB Atlas setup (cloud database)

1. Create account: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a **Free Shared Cluster**.
3. Create database user (username + strong password).
4. In **Network Access**, add your IP for local testing, then later allow Render:
   - temporary: `0.0.0.0/0` (quick setup)
   - recommended later: restrict to required addresses
5. In **Connect > Drivers**, copy connection string:
   - format: `mongodb+srv://<user>:<pass>@cluster.mongodb.net/divya_portfolio?retryWrites=true&w=majority`
6. Put it into backend `MONGO_URI`.

---

## 4) Deploy backend to Render

Platform link: [Render](https://render.com/)

### Option A (Dashboard)
1. Push this project to GitHub.
2. In Render: **New + > Web Service**.
3. Connect your GitHub repo.
4. Set:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables:
   - `PORT=10000`
   - `MONGO_URI=<atlas connection string>`
   - `CLIENT_ORIGIN=<your Vercel domain>`
6. Click **Create Web Service**.
7. After deploy, test:
   - `https://your-render-service.onrender.com/health`

### Option B (`render.yaml`)
This repo includes `render.yaml`; Render can auto-detect it during setup.

---

## 5) Deploy frontend to Vercel

Platform link: [Vercel](https://vercel.com/)

1. Push project to GitHub.
2. In Vercel: **Add New > Project**.
3. Import your repo.
4. Set:
   - **Root Directory**: `client`
   - Framework is auto-detected as Vite.
5. Add environment variable:
   - `VITE_API_BASE_URL=https://your-render-service.onrender.com`
6. Deploy.

This project includes `client/vercel.json` to keep SPA routing safe in production.

---

## 6) Connect frontend and backend

After both are live:

1. Copy your Vercel URL (frontend).
2. Update Render env var:
   - `CLIENT_ORIGIN=https://your-vercel-domain.vercel.app`
3. Save + redeploy backend.
4. Ensure frontend `VITE_API_BASE_URL` points to Render URL.
5. Open your live site and submit contact form.
6. Verify data in MongoDB Atlas collection:
   - database: `divya_portfolio` (or from URI)
   - collection: `contacts`

---

## 7) Frontend performance and production checks

Run before every deploy:

```bash
cd client
npm run lint
npm run build
```

Check bundle output and fix warnings before shipping.

---

## 8) Backend production checks

```bash
cd server
node --check index.js
npm start
```

Backend includes:
- Env-based configuration
- CORS allowlist via `CLIENT_ORIGIN`
- Health endpoint: `GET /health`
- Validation for required contact fields

---

## 9) Public URLs (what you will share)

- Frontend URL: `https://your-vercel-domain.vercel.app`
- Backend URL: `https://your-render-service.onrender.com`
- Health check: `https://your-render-service.onrender.com/health`

Once deployed, your portfolio is globally accessible.

---

## 10) Optional: custom domain

### Vercel (frontend custom domain)
1. Project > **Settings > Domains**
2. Add domain (example: `divyap.dev`)
3. Update DNS in your domain provider as shown by Vercel
4. Wait for SSL provisioning

### Render (API custom domain)
1. Service > **Settings > Custom Domains**
2. Add subdomain (example: `api.divyap.dev`)
3. Configure DNS records
4. Update frontend `VITE_API_BASE_URL` to custom API domain

---

## 11) Local development quick start

### Backend
```bash
cd server
copy .env.example .env
npm install
npm start
```

### Frontend
```bash
cd client
copy .env.example .env
npm install
npm run dev
```

---

## 12) API reference

### `POST /contact`

Body:

```json
{
  "name": "Your Name",
  "email": "you@email.com",
  "message": "Hello!"
}
```

Success response:

```json
{
  "message": "Message stored.",
  "id": "mongodb_document_id"
}
```
=======
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
>>>>>>> 90b2da7ecd2436dc37ff67ca0e5346c4d6322b46
