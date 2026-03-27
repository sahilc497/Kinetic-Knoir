# 🏋️ Dumbbell Workout Tracker

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) fitness tracker with auto day detection, persistent exercise tracking, and a premium dark fitness UI.

## ✨ Features

- **Auto Day Detection** — Detects current day and shows the correct workout plan
- **Live Clock** — Real-time updating clock display
- **Exercise Tracking** — Check off exercises with animated cards
- **Persistent Progress** — Saved to MongoDB, survives page refresh
- **Progress Bar** — Visual percentage with shimmer animation
- **JWT Authentication** — Separate tracking per user
- **Auto Reset** — Checklist resets at midnight
- **Premium UI** — Dark glassmorphism theme with neon accents and Framer Motion animations

## 🗓️ Weekly Plan

| Day | Type | Exercises |
|-----|------|-----------|
| Monday & Friday | PUSH | Floor Press, Pullover, Shoulder Press, Lateral Raises, Tricep Extension |
| Tuesday & Saturday | PULL | DB Row, Bent-Over Row, Reverse Fly, Bicep Curl, Hammer Curl |
| Wednesday & Sunday | LEGS + ABS | Squat, Lunges, RDL, Calf Raises, Russian Twists, Leg Raises |
| Thursday | REST | 10K Steps Only 🚶‍♂️ |

## 🚀 Setup

### Prerequisites
- **Node.js** (v18+)
- **MongoDB** running locally or Atlas connection string

### 1. Clone & Install

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 2. Configure Environment

Edit `server/.env`:
```env
MONGO_URI=mongodb://localhost:27017/workout-tracker
JWT_SECRET=your_secret_key_here
PORT=5000
```

### 3. Run

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

Open **http://localhost:5173** in your browser.

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/workout/today` | Get today's workout |
| GET | `/api/progress` | Fetch today's progress |
| POST | `/api/progress` | Save completed exercises |
| DELETE | `/api/progress/reset` | Reset day's progress |

## 🛠️ Tech Stack

**Frontend:** React (Vite), Tailwind CSS v4, Framer Motion, Axios, Lucide React  
**Backend:** Node.js, Express.js, JWT  
**Database:** MongoDB (Mongoose)
