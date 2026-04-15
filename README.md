# 💰 Finance Data Processing & Access Control System

A full-stack Finance Dashboard system built using **Node.js, Express, MongoDB, and React** with Role-Based Access Control (RBAC).

---

## 🚀 Features

### 👤 User Management
- Register & Login users
- Role-based system:
  - 👑 Admin → Full access
  - 📊 Analyst → View + dashboard access
  - 👀 Viewer → Read-only access

---

### 💰 Financial Records
- Create income/expense records
- View all records
- Categorized transactions
- Date-wise entries

---

### 📊 Dashboard Analytics
- Total Income
- Total Expenses
- Net Balance
- Summary view for analytics

---

### 🔐 Access Control (RBAC)
- Middleware-based role protection
- API access restricted based on role
- Secure JWT authentication

---

## 🏗️ Tech Stack

### Backend:
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- JWT Authentication
- Bcrypt.js

### Frontend:
- React (Vite)
- Axios
- JavaScript
- Basic CSS

---

## 📁 Project Structure

### Backend
finance-backend/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── server.js
└── .env

---

### Frontend
finance-frontend/
│
├── src/
│ ├── components/
│ ├── api/
│ ├── App.jsx
│ └── main.jsx

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/your-username/finance-project.git
cd finance-project
``` 

### 🔧 Backend Setup
```bash
cd finance-backend
npm install
``` 

### Create .env file
```bash
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
``` 

### Run Backend
```bash
npm run dev
``` 

### 💻 Frontend Setup
```bash
cd finance-frontend
npm install
npm run dev
``` 

### 🔗 API Endpoints
```bash
 Auth Routes
POST /api/auth/register
POST /api/auth/login
``` 

```bash
 Records Routes
GET /api/records
POST /api/records
PUT /api/records/:id
DELETE /api/records/:id
``` 
```bash

 Dashboard
GET /api/dashboard
``` 



### 🔐 Role Permissions
```bash

| Role    | Access                |
| ------- | --------------------- |
| Admin   | Full CRUD + Dashboard |
| Analyst | View + Dashboard      |
| Viewer  | Read-only access      |

``` 



### 🧪 Example Users
```bash
Admin
{
  "email": "admin@gmail.com",
  "password": "123456"
}

Analyst
{
  "email": "analyst@gmail.com",
  "password": "123456"
}

Viewer
{
  "email": "viewer@gmail.com",
  "password": "123456"
}
``` 


### 🚀 Deployment (Optional)
```bash
Backend → Render / Railway
Frontend → Vercel / Netlify
Database → MongoDB Atlas
``` 