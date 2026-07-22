# 🏋️ GoFit – Full-Stack Fitness & Wellness Platform

GoFit is a modern full-stack fitness and wellness platform built using the MERN stack. It enables users to manage workouts, monitor nutrition, track fitness progress, and achieve their health goals through an intuitive and responsive interface.

---

## ✨ Features

- 🔐 Secure user registration and JWT authentication
- 💪 Workout planning and tracking
- 🥗 Nutrition management
- 🎯 Personalized fitness goals
- 📊 Dashboard with fitness analytics
- 👤 User profile management
- 📱 Responsive web interface
- 🌐 RESTful API with Express.js
- 🗄️ MongoDB database integration

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js

### Mobile
- React Native
- Expo

---

## 📂 Project Structure

```text
GoFit/
├── client-app/        # React Native Mobile Application
├── client-web/        # React.js Web Application
├── server/            # Express.js Backend API
└── README.md
```

---

# ⚙️ Backend Setup

## Prerequisites

- Node.js (v16 or above)
- MongoDB Atlas or Local MongoDB

## Installation

```bash
cd server
npm install
```

### Environment Variables

Create a `.env` file inside the `server` folder.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

### Run Backend

```bash
npm run dev
```

or

```bash
npm start
```

Backend runs at:

```
http://localhost:5000
```

---

# 🌐 Web Application Setup

```bash
cd client-web
npm install
npm run dev
```

Visit

```
http://localhost:5173
```

---

# 📱 Mobile Application Setup

```bash
cd client-app
npm install
npm start
```

Open using **Expo Go** or an Android/iOS Emulator.

---

# 🔑 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

---

## Workouts

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/workouts` | Get all workouts |
| POST | `/api/workouts` | Create workout |
| GET | `/api/workouts/:id` | Get workout by ID |
| DELETE | `/api/workouts/:id` | Delete workout |

---

## 🚀 Future Enhancements

- AI Workout Recommendations
- Diet Recommendation System
- Exercise Videos
- Water Intake Reminder
- Sleep Tracking
- BMI Calculator
- Dark & Light Theme
- Fitness Challenges
- Push Notifications
- Google Login

---

## 📸 Screenshots

Add screenshots here after completing the project.

```
screenshots/
│── login.png
│── dashboard.png
│── workout.png
│── nutrition.png
│── profile.png
```

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Meganthan Muthusamy**

GitHub:
https://github.com/Meganthan003

---

⭐ If you found this project helpful, consider giving it a **Star** on GitHub.