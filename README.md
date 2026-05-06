# 🚀 Professional Portfolio Website

A full-stack personal portfolio website for a Computer Science student, built with **React.js**, **Node.js/Express**, and **PostgreSQL**. This system features a dynamic project board, skills management, and a secure contact form.

![Tech Stack](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)

---

## ✨ Features

- **Dynamic Projects**: Projects are fetched from a PostgreSQL database via a REST API.
- **Skills Matrix**: Proficiency-based skills display grouped by category.
- **Modern UI/UX**: Dark/Light mode support with glassmorphism and smooth animations.
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewing.
- **Contact System**: Functional contact form with server-side processing.

---

## 📁 Project Structure

```
Blogger/
├── client/               # React frontend (Vite)
│   ├── src/
│   │   ├── api/          # Axios instance configured for API communication
│   │   ├── components/   # UI Components (Navbar, Footer, etc.)
│   │   ├── context/      # ThemeContext for global state
│   │   ├── hooks/        # Custom hooks (useFetch)
│   │   ├── pages/        # Main sections (Home, About, Skills, Projects, Contact)
│   │   ├── assets/       # Images, Logo, Avatar
│   │   └── index.css     # Global styles and Design System
│   ├── .env              # Frontend environment variables
│   └── package.json
│
└── server/               # Node.js/Express backend
    ├── prisma/
    │   ├── schema.prisma # PostgreSQL Database Schema
    │   └── seed.js       # Database seeder (Projects & Skills)
    ├── src/
    │   ├── config/       # Database connection config
    │   ├── controllers/  # API business logic
    │   ├── middleware/   # Validation & Error Handling
    │   ├── routes/       # API endpoints definition
    │   └── app.js        # Server entry point
    ├── .env              # Backend environment variables
    └── package.json
```

---

## ⚡ Prerequisites

Before running locally, ensure you have the following installed:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18+ | [nodejs.org](https://nodejs.org) |
| PostgreSQL | v14+ | [postgresql.org](https://www.postgresql.org) |
| npm | v9+ | Included with Node.js |

---

## 🛠️ Local Setup — Step by Step

### Step 1 — Clone the repository
```bash
git clone https://github.com/Jacob-Kur-Ayuen-Areet/Career-website.git
cd Career-website
```

### Step 2 — Set up the Database

1. Create a new PostgreSQL database (e.g., via pgAdmin or `psql`):
```sql
CREATE DATABASE portfolio_db;
```

---

### Step 3 — Configure the Backend

```bash
cd server
```

Create a `.env` file in the `server` folder:
```env
DATABASE_URL="postgresql://YOUR_USER:YOUR_PASSWORD@localhost:5432/portfolio_db"
PORT=5000
CLIENT_URL="http://localhost:5173"
NODE_ENV="development"
```

---

### Step 4 — Initialize & Seed

```bash
# Install dependencies
npm install

# Run Prisma migrations to create tables
npm run db:migrate

# Seed the database with projects and skills
npm run db:seed
```

---

### Step 5 — Start the Servers

**Start Backend (Server folder):**
```bash
npm run dev
```

**Start Frontend (Client folder in a new terminal):**
```bash
cd client
npm install
npm run dev
```

Visit **http://localhost:5173** to see the system in action!

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Fetch all projects from DB |
| GET | `/api/skills` | Fetch skills by category |
| POST | `/api/contact` | Submit message to database |

---

## 🚀 Deployment

### Frontend (Vercel)
- Connect your GitHub repo to Vercel.
- Set Root Directory to `client`.
- Add `VITE_API_URL` environment variable pointing to your deployed backend.

### Backend (Render / Railway)
- Set Root Directory to `server`.
- Add `DATABASE_URL` from your cloud PostgreSQL provider (e.g., Neon.tech).
- Run `npx prisma migrate deploy` in your build command.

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
