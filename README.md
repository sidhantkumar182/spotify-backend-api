# 🎵 Spotify Backend API

A RESTful backend API for a Spotify-inspired music streaming application built with **Node.js**, **Express.js**, and **MongoDB**. The project provides secure user authentication, playlist management, media uploads, and role-based authorization.

## 🚀 Features

- 🔐 User Authentication using JWT
- 👤 User Registration & Login
- 🎵 Playlist Management
- 📁 Media Upload with ImageKit
- 🛡️ Role-Based Authorization
- 🌐 RESTful API Architecture
- 💾 MongoDB Database Integration
- ⚡ Express.js Backend

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Token)
- **Cloud Storage:** ImageKit
- **Password Hashing:** bcrypt
- **Environment Variables:** dotenv

---

## 📂 Project Structure

```
spotify-backend-api/
│── config/
│── controllers/
│── middleware/
│── models/
│── routes/
│── services/
│── utils/
│── app.js
│── package.json
│── .env
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/sidhantkumar182/spotify-backend-api.git
```

### Navigate to the project

```bash
cd spotify-backend-api
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file in the project root and add the required credentials.

Example:

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL_ENDPOINT=your_url_endpoint
```

### Start the server

```bash
npm start
```

For development:

```bash
npm run dev
```

---

## 📌 API Endpoints

### Authentication

- `POST /register` – Register a new user
- `POST /login` – Login user

### Users

- `GET /users`
- `GET /profile`

### Playlist

- `POST /playlist`
- `GET /playlist`
- `PUT /playlist/:id`
- `DELETE /playlist/:id`

### Media

- `POST /upload`

> Endpoint names may vary slightly depending on your implementation.

---

## 🔒 Authentication

Protected routes require a valid JWT token.

Example:

```
Authorization: Bearer <your_jwt_token>
```

---

## 📸 Media Upload

Media files are uploaded securely using **ImageKit** cloud storage.

---

## 🌟 Future Improvements

- Song Search
- Like & Favorite Songs
- Album Management
- Artist Profiles
- Recently Played
- Music Recommendations
- Admin Dashboard

---

## 👨‍💻 Author

**Sidhant Kumar**

GitHub: https://github.com/sidhantkumar182

---

## 📄 License

This project is developed for educational and learning purposes.
