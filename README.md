# 🚀 MERN Blog Platform

A minimal, production-style blogging platform built using the MERN stack with authentication and role-based access.

---

## 🧰 Tech Stack

* **Frontend:** React, Redux, Axios, React Router
* **Backend:** Node.js, Express
* **Database:** MongoDB
* **Auth:** JWT

---

## ✨ Features

* User registration & login
* JWT authentication
* Create, read, update, delete posts
* Add & delete comments
* Role-based access (admin & user)
* Author filtering & latest posts
* Protected frontend routes

---

## 📁 Project Structure

```text
backend/
frontend/
```

---

## ⚙️ Setup Instructions

### 1. Install Dependencies

```bash
# backend
cd backend
npm install

# frontend
cd ../frontend
npm install
```

---

### 2. Setup Environment Variables

Create `.env` files in both **backend** and **frontend** using the following examples:

#### 📌 Backend (`backend/.env.example`)

```env
PORT=
MONGO_URI=
JWT_SECRET=
```

#### 📌 Frontend (`frontend/.env.example`)

```env
REACT_APP_API_URL=
```

👉 Copy these into `.env` files and fill in the values.

---

### 3. Setup MongoDB

#### Option A: Local MongoDB

Make sure MongoDB is running:

```bash
mongod
```

#### Option B: MongoDB Atlas

* Create a free cluster
* Use your Atlas connection string in backend config

---

### 4. Run the Application

Open **two terminals**:

#### ▶ Backend

```bash
cd backend
npm run dev
```

#### ▶ Frontend

```bash
cd frontend
npm start
```

---

## 🌐 App URLs

* Frontend → http://localhost:3000
* Backend → http://localhost:5000

---

## 📡 API Overview

### Auth

* `POST /api/auth/register`
* `POST /api/auth/login`

### Posts

* `GET /api/posts`
* `POST /api/posts`
* `PUT /api/posts/:id`
* `DELETE /api/posts/:id`

### Comments

* `GET /api/comments/post/:postId`
* `POST /api/comments`
* `DELETE /api/comments/:id`

---

## ⚠️ Common Issues

* `ECONNREFUSED 127.0.0.1:27017` → MongoDB not running
* Auth errors → Check JWT setup
* API not working → Verify backend is running
* Title Search → title filter not working for case mismatch

---

## 🔮 Future Improvements

* Global error handler for backend (centralized error middleware)
* Dockerize the application for easy deployment
* Implement CI/CD pipeline (GitHub Actions / similar)
* UI/UX improvements and responsiveness fixes
* Show comment count on homepage post cards
* Add user profile section (posts, activity, etc.)

---

 
