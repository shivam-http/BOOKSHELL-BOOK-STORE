# 📚 BookShell – Book Store Application

BookShell is a full-stack Book Store application built using the **MERN stack**.  
It consists of three separate applications:

- **Frontend** – User-facing book store
- **Admin** – Admin dashboard for managing books and orders
- **Backend** – REST API server

---

## 📁 Project Structure
BookSeller-main/
│
- **├── frontend/** # User frontend (Vite + React)
- **├── admin/** # Admin panel (Vite + React)
- **└── backend/** # Node.js + Express + MongoDB backend

---

## 🛠️ Tech Stack

- **Frontend / Admin:** React, Vite, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Payments:** Stripe
- **Package Manager:** npm

---

## ⚙️ Environment Variables (Backend)

Create a `.env` file **inside the `backend` folder**.

### 📄 backend/.env

```env
MONGODB_URL=mongodb://127.0.0.1:27017/BookSeller

STRIPE_SECRET_KEY=your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here

FRONTEND_URL=http://localhost:5173
PORT=4000
```

## 🚀 How to Run the Project Locally

You need to open 3 separate terminals, one for each folder.

🔹 Terminal 1 – Backend
```
cd backend
npm install
npm start
```

Backend will run on:

http://localhost:4000

🔹 Terminal 2 – Frontend
```
cd frontend
npm install
npm run dev
```

Frontend will run on:

http://localhost:5173

🔹 Terminal 3 – Admin Panel
```
cd admin
npm install
npm run dev
```

Admin panel will run on:

http://localhost:5174


(or the port shown in terminal)

## 🗄️ Database Setup

Make sure MongoDB is installed and running locally

Default database used: BookSeller



👨‍💻 Author

Shivam Jaswal
BookShell – Full Stack Book Store Project


---


