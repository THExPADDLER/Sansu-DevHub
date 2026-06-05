<div align="center">

# 🚀 DevHub

### _The Developer's Social Platform_

**Showcase your projects · Connect via GitHub · Share your skills**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

</div>

---

## 📖 What is DevHub?

**DevHub** is a full-stack developer-focused social platform where developers can **sign in with GitHub**, showcase their projects, explore a public project feed, and build a rich developer profile — all in one place. The platform integrates directly with the **GitHub API** to fetch your real repositories and display them on your profile.

> Built during a Mini-Hackathon as a MERN-stack application with GitHub OAuth, ImageKit media uploads, and a two-token JWT authentication strategy.

---

## ✨ Features

- 🔐 **GitHub OAuth Login** — Sign in with your GitHub account; your GitHub repos are fetched and displayed on your profile automatically
- 📧 **Email / Password Auth** — Traditional registration & login with bcrypt-hashed passwords
- 🔄 **Two-Token JWT Strategy** — Short-lived `accessToken` + long-lived `refreshToken` stored in HTTP-only cookies
- 📁 **Project Showcase Feed** — Browse, search, and filter developer projects by tech stack
- 🧑‍💻 **Developer Profiles** — Personalized profile pages with bio, skills, social links, banner & avatar (uploaded via ImageKit)
- 🖼️ **ImageKit Integration** — Cloud-based image hosting for profile pictures and banner images
- 🛡️ **Protected Routes** — Client and server-side route guards for authenticated sections

---

## 🔮 Upcoming Features

- 📝 **Developer Blog** — A dedicated space for developers to publish and discover technical articles, tutorials, and dev diaries
- 💬 **Interactions** — Likes, comments, and bookmarks on projects and blogs
- 🔔 **Notifications** — Real-time alerts for profile activity
- 🌐 **GitHub Repo Sync** — Enhanced GitHub integration to pin and sync repositories directly to your DevHub profile

---

## 🏗️ Tech Stack

### Frontend (`/client`)
| Technology | Purpose |
|---|---|
| React 19 | UI Framework |
| Vite 7 | Build tool & dev server |
| TailwindCSS v4 | Utility-first styling |
| shadcn/ui + Radix UI | Accessible UI components |
| React Router v7 | Client-side routing |
| TanStack Query v5 | Server state & data fetching |
| Axios | HTTP client |
| Lucide React + React Icons | Icon libraries |
| React Hot Toast | Toast notifications |

### Backend (`/server`)
| Technology | Purpose |
|---|---|
| Node.js + Express 5 | REST API server |
| MongoDB + Mongoose | Database & ODM |
| Passport.js (passport-github2) | GitHub OAuth strategy |
| JWT (jsonwebtoken) | Access & refresh token auth |
| bcryptjs | Password hashing |
| ImageKit | Image/media uploads |
| Multer | Multipart form-data handling |
| cookie-parser | HTTP-only cookie management |

---

## 📂 Project Structure

```
DevHub/
├── client/                  # React + Vite frontend
│   └── src/
│       ├── api/             # Axios instances & API calls
│       ├── components/      # Shared UI components
│       ├── context/         # React context providers
│       ├── features/        # Feature modules
│       │   ├── auth/        # Login & Signup components
│       │   ├── profile/     # Developer profile page
│       │   └── projects/    # Project feed, detail & upload
│       ├── layouts/         # RootLayout & AuthLayout
│       ├── lib/             # Utility functions
│       └── routes/          # Router config & route guards
│
└── server/                  # Express.js backend
    └── src/
        ├── config/          # DB & Passport config
        ├── controllers/     # Route handler logic
        ├── middleware/       # Auth & error middleware
        ├── models/          # Mongoose schemas
        │   ├── user.model.js
        │   ├── project.model.js
        │   ├── blog.model.js
        │   └── interaction.model.js
        ├── routes/          # Express routers
        │   ├── auth.routes.js
        │   ├── user.routes.js
        │   ├── project.routes.js
        │   ├── blog.routes.js
        │   └── interaction.routes.js
        └── services/        # Business logic layer
```

---

## 🔌 API Reference

### 🔐 Auth — `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/register` | Public | Register with email & password |
| `POST` | `/login` | Public | Login; sets JWT cookies |
| `POST` | `/refresh` | Cookie | Issue new access token |
| `POST` | `/logout` | Cookie | Clear auth cookies |
| `GET`  | `/github` | Public | Redirect to GitHub OAuth |
| `GET`  | `/github/callback` | GitHub | Handle OAuth callback |

### 👤 Users — `/api/users`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET`  | `/me` | Protected | Get logged-in user's data |
| `PATCH` | `/update` | Protected | Update bio, skills, profile picture (form-data) |

### 📁 Projects — `/api/projects`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET`  | `/feed` | Public | Browse projects; filter by `?tech=React&search=name` |
| `POST` | `/` | Protected | Create a new project |
| `GET`  | `/:id` | Public | Get single project details |
| `PATCH` | `/:id` | Protected | Update your project |
| `DELETE` | `/:id` | Protected | Delete your project |

### 📝 Blogs — `/api/blogs`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET`  | `/` | Public | Fetch all blogs with author details |

### ❤️ Interactions — `/api/interactions`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/` | Protected | Like / bookmark a project |

---

## ⚙️ Local Setup

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)
- ImageKit account
- GitHub OAuth App (for GitHub login)

### 1. Clone the repo

```bash
git clone https://github.com/your-username/DevHub.git
cd DevHub
```

### 2. Setup the Server

```bash
cd server
npm install
```

Create a `.env` file inside `/server`:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
CLIENT_URL=http://localhost:5173

# GitHub OAuth App credentials
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_CALLBACK_URL=http://localhost:3000/api/auth/github/callback

# ImageKit credentials
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id
```

```bash
npm run dev
```

### 3. Setup the Client

```bash
cd client
npm install
```

Create a `.env` file inside `/client`:

```env
VITE_API_URL=http://localhost:3000
```

```bash
npm run dev
```

### 4. Open in Browser

Visit `http://localhost:5173`

---

## 🌐 Deployment

| Layer | Platform |
|-------|----------|
| Frontend | Vercel (configured via `vercel.json`) |
| Backend | Render / Railway / any Node host |
| Database | MongoDB Atlas |
| Media | ImageKit CDN |

> **Note:** After deploying, update the `CLIENT_URL` and `GITHUB_CALLBACK_URL` in your server `.env` to match the production URLs.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

Built with ❤️ by [Shashank Lakhera](https://github.com/S-lakhera)

</div>
#   S a n s u - D e v H u b  
 #   S a n s u - D e v H u b  
 