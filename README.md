# Real-Time Chat App

A full-stack real-time chat application built with the MERN stack and Socket.IO.

## Features

- JWT-based authentication (signup, login, logout)
- Real-time messaging with Socket.IO
- Online user status
- Profile picture upload via Cloudinary
- Responsive UI with TailwindCSS

## Tech Stack

**Frontend:** React, Zustand, TailwindCSS, Axios, Socket.IO Client  
**Backend:** Node.js, Express, MongoDB, Mongoose, Socket.IO  
**Other:** Cloudinary (image uploads), JWT (auth), bcrypt (password hashing)

## Getting Started

### Prerequisites
- Node.js
- MongoDB Atlas account
- Cloudinary account

### Installation

1. **Clone the repo**
```bash
git clone https://github.com/AarushTe/Real-time-chat-app.git
cd Real-time-chat-app
```

2. **Setup Backend**
```bash
cd backend
npm install
```

3. **Setup Frontend**
```bash
cd frontend
npm install
```

4. **Environment Variables**

Create a `.env` file in the `backend` folder:
```env
PORT=10301
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Running the App

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

Frontend runs on `http://localhost:5173`  
Backend runs on `http://localhost:10301`
