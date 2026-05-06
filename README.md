# 🚀 CS Portfolio Website

A full-stack personal portfolio website for a Computer Science student, built with **React.js**, **Node.js/Express**, and **PostgreSQL**.

![Tech Stack](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)

---

## 📁 Project Structure

```
Blogger/
├── client/               # React frontend (Vite)
│   ├── src/
│   │   ├── api/          # Axios instance
│   │   ├── components/   # Navbar, Footer
│   │   ├── context/      # ThemeContext (dark/light)
│   │   ├── hooks/        # useFetch
│   │   ├── pages/        # Home, About, Skills, Projects, Contact
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css     # Design system
│   ├── .env
│   └── package.json
│
└── server/               # Node.js/Express backend
    ├── prisma/
    │   ├── schema.prisma # Database schema
    │   └── seed.js       # Sample data seeder
    ├── src/
    │   ├── config/       # Prisma client
    │   ├── controllers/  # Business logic
    │   ├── middleware/    # Validation, error handling
    │   ├── routes/       # Express routers
    │   └── app.js        # Entry point
    ├── .env
    └── package.json
```

---

## ⚡ Prerequisites

Before running locally, make sure you have:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18+ | https://nodejs.org |
| PostgreSQL | v14+ | https://www.postgresql.org |
| npm | v9+ | Included with Node.js |

---

## 🛠️ Local Setup — Step by Step

### Step 1 — Clone the repository
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

### Step 2 — Set up the Database

1. Open **pgAdmin** or **psql** and create a new database:
```sql
CREATE DATABASE portfolio_db;
```

2. Note your PostgreSQL **username**, **password**, **host** (usually `localhost`), and **port** (usually `5432`).

---

### Step 3 — Configure the Backend

```bash
cd server
```

Open `server/.env` and update with your real credentials:
```env
DATABASE_URL="postgresql://YOUR_USER:YOUR_PASSWORD@localhost:5432/portfolio_db"
PORT=5000
CLIENT_URL="http://localhost:5173"
NODE_ENV="development"
```

---

### Step 4 — Install & Migrate the Database

```bash
# Install dependencies
npm install

# Run Prisma migrations (creates tables in PostgreSQL)
npm run db:migrate

# Seed with sample data (projects, skills)
npm run db:seed
```

---

### Step 5 — Start the Backend

```bash
npm run dev
```

You should see:
```
✅ Server running on http://localhost:5000
   Environment: development
```

Test it: open http://localhost:5000 in your browser — you should see `🚀 Portfolio API is running!`

---

### Step 6 — Configure the Frontend

Open a **new terminal**:

```bash
cd client
```

The `client/.env` file is already configured for local development:
```env
VITE_API_URL=http://localhost:5000
```

---

### Step 7 — Install & Start the Frontend

```bash
npm install
npm run dev
```

Open **http://localhost:5173** in your browser. 🎉

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Fetch all projects |
| POST | `/api/projects` | Add a new project |
| GET | `/api/skills` | Fetch all skills |
| POST | `/api/skills` | Add a new skill |
| POST | `/api/contact` | Submit a contact message |

### Example: Add a Project
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Project",
    "description": "A cool project I built.",
    "tech_stack": ["React", "Node.js"],
    "github_link": "https://github.com/you/project",
    "demo_link": "https://myproject.vercel.app"
  }'
```

### Example: Add a Skill
```bash
curl -X POST http://localhost:5000/api/skills \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Rust",
    "level": 55,
    "category": "Languages"
  }'
```

---

## 🗄️ Database Schema

```prisma
model Project {
  id          Int      @id @default(autoincrement())
  title       String
  description String
  tech_stack  String[]
  github_link String?
  demo_link   String?
  created_at  DateTime @default(now())
}

model Skill {
  id       Int    @id @default(autoincrement())
  name     String
  level    Int        // 0–100
  category String     // Languages | Frameworks | Tools
}

model Contact {
  id         Int      @id @default(autoincrement())
  name       String
  email      String
  message    String
  created_at DateTime @default(now())
}
```

---

## 🚀 Deployment Guide

### Frontend → Vercel

1. Push `client/` to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import repo
3. Set **Root Directory** to `client`
4. Add environment variable:
   ```
   VITE_API_URL = https://your-backend.onrender.com
   ```
5. Deploy ✅

---

### Backend → Render

1. Push `server/` to GitHub
2. Go to [render.com](https://render.com) → **New Web Service** → Connect repo
3. Set **Root Directory** to `server`
4. Build command: `npm install && npx prisma generate`
5. Start command: `npm start`
6. Add environment variables:
   ```
   DATABASE_URL = <your cloud postgres URL>
   PORT = 5000
   CLIENT_URL = https://your-portfolio.vercel.app
   NODE_ENV = production
   ```
7. Deploy ✅

---

### Database → Neon (Free PostgreSQL Cloud)

1. Go to [neon.tech](https://neon.tech) → Create account → New Project
2. Copy the **Connection String** (starts with `postgresql://...`)
3. Paste it as `DATABASE_URL` in Render's environment variables
4. In Render, add a one-time job or run locally:
   ```bash
   DATABASE_URL="your_neon_url" npx prisma migrate deploy
   DATABASE_URL="your_neon_url" node prisma/seed.js
   ```

---

## 🎨 Customization

To personalize the portfolio, update:

| File | What to Change |
|------|---------------|
| `client/src/pages/Home.jsx` | Name, bio, role, stats |
| `client/src/pages/About.jsx` | Education, facts, interests |
| `client/src/components/Footer.jsx` | Social links |
| `client/index.html` | Meta title & description |
| `server/prisma/seed.js` | Your real projects & skills |
| `server/.env` | Database credentials |

---

## 🛠 Available Scripts

### Server
| Command | Description |
|---------|-------------|
| `npm run dev` | Start with hot-reload (nodemon) |
| `npm start` | Start production server |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:studio` | Open Prisma Studio (DB GUI) |
| `npm run db:reset` | Reset database (⚠️ deletes all data) |

### Client
| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 📄 License

MIT © Alex Johnson
