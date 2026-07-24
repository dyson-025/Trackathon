<div align="center">

# 🎯 Trackathon

### Transform YouTube Playlists into a Structured Learning Experience

Trackathon is a full-stack MERN application that transforms ordinary YouTube playlists into a distraction-free learning workspace. Instead of simply watching videos, learners can track progress, stay consistent with learning streaks and a GitHub-style heatmap, organise notes, and resume exactly where they left off.

<p>

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?style=for-the-badge&logo=tailwindcss)
![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-orange?style=for-the-badge)

</p>

## 🔗 Live Demo

🌐 **Website:** https://trackathon-tau.vercel.app

## 🎥 Product Tour

<table width="100%">
<tr>
<td align="center">

<h3>📚 Learning Workflow</h3>

<img src="assets/learning-workflow-demo.gif" alt="Learning Workflow Demo" width="70%">

</td>
</tr>
</table>

<table width="100%">
<tr>

<td width="50%" align="center">

<h3>🚀 Authentication</h3>

<img src="assets/authentication-demo.gif" alt="Authentication Demo" width="95%">

</td>

<td width="50%" align="center">

<h3>⚙️ Productivity</h3>

<img src="assets/productivity-demo.gif" alt="Productivity Demo" width="95%">

</td>

</tr>
</table>

</div>

---

# 📖 Why Trackathon?

While learning Data Structures & Algorithms through **Striver's roadmap**, I realised how motivating a structured learning path can be. Every topic had a clear roadmap, progress tracking, and a sense of accomplishment.

However, YouTube playlists lacked that experience.

There was no structured dashboard, no consistency tracking, no organised progress, and no dedicated workspace for learning.

So I built **Trackathon** to bring that same structured learning experience to YouTube—helping learners stay focused, track their progress, maintain learning streaks, visualise consistency through a GitHub-style heatmap, and organise long playlists into manageable learning journeys.

---

# ✨ Features

## 🔐 Authentication

- Secure JWT Authentication
- Register & Login
- Logout
- Password Encryption using bcrypt

### 📚 Playlist Management

- Import Public YouTube Playlists
- Playlist Library
- Playlist Details
- Playlist Re-sync
- Delete Playlist

### 🎥 Learning Experience

- Embedded YouTube Player
- Resume Watching
- Continue Learning
- Playlist Queue
- Video Progress Tracking
- Video Notes

### 📊 Learning Analytics

- Dashboard Overview
- Recent Playlists
- Learning Streak
- GitHub-style Heatmap
- Total Playlists
- Total Videos
- Completed Videos

### ⚙️ User Settings

- Profile Update
- Password Change
- About Section
- Danger Zone

### 🎨 User Experience

- Responsive Design
- Modern Dark Theme
- Toast Notifications
- Smooth Navigation
- Distraction-free Learning Interface

---

# 🔄 Playlist Re-sync

Keep your imported playlists up to date.

Whenever new videos are added to the original YouTube playlist, Trackathon can fetch and append them while preserving your existing learning progress.

> **Note:** Deleted videos from the original YouTube playlist are currently retained in the imported playlist.

---

# 🖼️ Application Preview

## 🚀 Getting Started

| Landing | Import Playlist |
|---------|-----------------|
| ![](assets/screenshots/landing.png) | ![](assets/screenshots/import-playlist.png) |

---

## 🔐 Authentication

| Register | Login |
|----------|-------|
| ![](assets/screenshots/register.png) | ![](assets/screenshots/login.png) |

---

## 📊 Dashboard

| Dashboard | Library |
|-----------|---------|
| ![](assets/screenshots/dashboard.png) | ![](assets/screenshots/library.png) |

---

## 🎥 Learning Workspace

| Playlist Details | Learning Player |
|------------------|-----------------|
| ![](assets/screenshots/playlist-details.png) | ![](assets/screenshots/player.png) |

---

## 📝 Productivity

| Video Notes | Settings |
|-------------|----------|
| ![](assets/screenshots/notes.png) | ![](assets/screenshots/settings.png) |

---
# 🏗️ System Architecture

```mermaid
flowchart TD
    User([👤 User]) --> FE

    subgraph FE ["🎨 Frontend (React + Vite)"]
        direction TB
        F1["Responsive UI"]
        F2["Authentication"]
        F3["Dashboard"]
        F4["Playlist Management"]
        F5["Learning Workspace"]
        F6["Settings"]
    end

    FE <===>|"║ REST API / HTTP ║"| BE

    subgraph BE ["⚙️ Backend (Node.js + Express)"]
        direction TB
        B1["JWT Authentication"]
        B2["Playlist Management"]
        B3["Progress Tracking"]
        B4["Video Notes"]
        B5["YouTube Integration"]
    end

    BE <---> DB
    BE <---> YT

    subgraph DB ["🗄️ MongoDB Atlas"]
        direction TB
        D1["Users"]
        D2["Playlists"]
        D3["Video Progress"]
        D4["Notes"]
        D5["Streak & Heatmap"]
    end

    subgraph YT ["📡 YouTube Data API v3"]
        direction TB
        Y1["Playlist Metadata"]
        Y2["Videos"]
        Y3["Durations"]
        Y4["Thumbnails"]
    end

    %% Custom Styling
    style User fill:#38bdf8,stroke:#0284c7,color:#fff,stroke-width:2px
    style FE fill:#1e293b,stroke:#3b82f6,color:#fff,stroke-width:2px
    style BE fill:#1e293b,stroke:#22c55e,color:#fff,stroke-width:2px
    style DB fill:#1e293b,stroke:#10b981,color:#fff,stroke-width:2px
    style YT fill:#1e293b,stroke:#ef4444,color:#fff,stroke-width:2px
```
---

## ⚡ Tech Stack

### 🎨 Frontend

- React 19
- Vite
- Tailwind CSS v4
- React Router DOM
- Axios
- React YouTube
- React Hot Toast
- Lucide React

### ⚙️ Backend

- Node.js
- Express.js
- JWT Authentication
- bcrypt.js
- REST APIs
- CORS

### 🗄️ Database

- MongoDB Atlas
- Mongoose ODM

### 🌐 APIs

- YouTube Data API v3

### 🛠️ Developer Tools

- Git
- GitHub
- Postman
- ESLint

# 📂 Project Structure

```text
Trackathon
├── client
│   ├── public
│   └── src
│       ├── api                # Axios API layer
│       ├── components
│       │   ├── common
│       │   ├── layout
│       │   ├── modals
│       │   ├── playlist
│       │   └── settings
│       ├── context            # Global state management
│       ├── hooks              # Custom React hooks
│       ├── pages              # Application pages
│       ├── utils              # Helper utilities
│       ├── App.jsx
│       └── main.jsx
│
├── server
│   ├── config                 # Database configuration
│   ├── controllers            # Request handlers
│   ├── middleware             # JWT authentication
│   ├── models                 # Mongoose schemas
│   ├── routes                 # REST API routes
│   ├── services               # Business logic & YouTube API
│   ├── utils                  # Helper utilities
│   ├── app.js
│   └── server.js
│
├── assets
│   ├── screenshots
│   ├── authentication-demo.gif
│   ├── learning-workflow-demo.gif
│   └── productivity-demo.gif
│
├── README.md
└── LICENSE
```
# 🚀 Getting Started

Follow these steps to set up Trackathon locally.

## 📋 Prerequisites

Make sure you have the following installed:

- Node.js (v18 or later)
- npm
- MongoDB Atlas account
- YouTube Data API v3 Key
- Git

---

## 📥 Clone the Repository

```bash
git clone https://github.com/dyson-025/Trackathon.git

cd Trackathon
```

---

## 📦 Install Dependencies

### Frontend

```bash
cd client
npm install
```

### Backend

```bash
cd ../server
npm install
```

---

## 🔑 Environment Variables

### Backend (`server/.env`)

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

YOUTUBE_API_KEY=your_youtube_api_key
```

### Frontend (`client/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## ▶️ Run the Application

### Start Backend

```bash
cd server
npm run dev
```

### Start Frontend

```bash
cd client
npm run dev
```

---

## 🌍 Open in Browser

```
http://localhost:5173
```

The application should now be running locally.

# 🛣️ Roadmap

The following features are planned for future releases:

- [ ] AI-powered playlist summaries
- [ ] Smart video recommendations
- [ ] Search videos within imported playlists
- [ ] Learning analytics dashboard
- [ ] Playlist categories & tags
- [ ] Export & import learning progress
- [ ] Public profile & achievements
- [ ] Mobile-friendly PWA support

# 🤝 Contributing

Contributions are welcome!

If you'd like to improve Trackathon:

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

Please ensure your code follows the existing project structure and coding style.

# 📄 License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for more information.

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.

It helps others discover the project and motivates future development.
