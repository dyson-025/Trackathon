# 🎯 Trackathon

Trackathon is a distraction-free YouTube playlist tracker that helps learners organize playlists, track watch progress, take notes, and stay consistent throughout their learning journey.

---

## ✨ Features

- 🔐 JWT Authentication
- 📚 Import YouTube Playlists
- 🎥 Watch Videos Inside the App
- 📈 Progress Tracking
- 📝 Per-Video Notes
- 🔄 Playlist Resync
- 🔥 Learning Heatmap
- 📊 Dashboard Analytics
- ⚙️ User Settings

---

## 🛠 Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- React Router
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication

### APIs
- YouTube Data API v3

---

## 📂 Project Structure

client/
├── src/
│ ├── api/
│ ├── components/
│ ├── context/
│ ├── hooks/
│ ├── pages/
│ ├── utils/
│ └── App.jsx
│
server/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/
└── server.js

---

## 🚀 Getting Started

### Clone

```bash
git clone https://github.com/yourusername/trackathon.git
```

### Client

```bash
cd client
npm install
npm run dev
```

### Server

```bash
cd server
npm install
npm start
```

---

## 🔑 Environment Variables

### Client

```env
VITE_API_URL=http://localhost:5000/api
```

### Server

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
YOUTUBE_API_KEY=your_api_key
```

---

## 📸 Screenshots

(Add screenshots here)

---

## 🌟 Future Improvements

- AI-generated study plans
- Playlist summaries
- Smart recommendations
- Calendar integration

---

## 👨‍💻 Author

Aditya Aryan