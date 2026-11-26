# 🎵 Role-Based Authorization System

A modular backend application built with **Node.js, Express.js, and MongoDB**, implementing JWT-based authentication and role-based authorization.

The application provides separate access permissions for regular users and artists. Artists can upload music and create albums, while authenticated users can browse available music and albums.

The project demonstrates practical implementation of authentication, authorization middleware, database relationships, and cloud-based media storage.

## Features

- **User Registration:** Register with username, email, and password.
- **User Login:** Authenticate using username or email and password.
- **JWT Authentication:** Generate and verify JSON Web Tokens.
- **Role-Based Authorization:** Support two roles: `user` and `artist`.
- **Protected Routes:** Restrict access to resources based on user roles.
- **Password Hashing:** Secure passwords using bcryptjs.
- **Cookie-Based Authentication:** Store authentication tokens in HTTP cookies.
- **Music Management:** Create and retrieve music records.
- **Album Management:** Create and retrieve albums.
- **Cloud Media Storage:** Upload audio files using ImageKit.
- **Modular Architecture:** Separate controllers, routes, models, middleware, database, and services.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | Database modeling |
| JSON Web Token | Authentication |
| bcryptjs | Password hashing |
| cookie-parser | Cookie handling |
| Multer | File upload handling |
| ImageKit | Cloud media storage |
| dotenv | Environment variables |

## Project Structure

```text
Role-based-Authorization/
│
├── src/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── music.controller.js
│   │
│   ├── db/
│   │   └── db.js
│   │
│   ├── middlewares/
│   │   └── auth.middleware.js
│   │
│   ├── models/
│   │   ├── album.model.js
│   │   ├── music.model.js
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── music.routes.js
│   │
│   ├── services/
│   │   └── storage.service.js
│   │
│   └── app.js
│
├── .env
├── .gitignore
├── package-lock.json
├── package.json
└── server.js
```

### Architecture Overview

- **controllers:** Handle authentication and music-related request logic.
- **db:** Establishes the MongoDB database connection.
- **middlewares:** Verify JWT tokens and control access based on user roles.
- **models:** Define MongoDB schemas for users, music, and albums.
- **routes:** Define authentication and music API endpoints.
- **services:** Handle external storage operations through ImageKit.
- **app.js:** Configure Express middleware and register API routes.
- **server.js:** Connect to the database and start the application.

## 👥 User Roles & Permissions

The application supports two user roles:

| Feature | User | Artist |
|---|:---:|:---:|
| Register | ✅ | ✅ |
| Login | ✅ | ✅ |
| View Music | ✅ | ✅ |
| View Albums | ✅ | ✅ |
| Create Music | ❌ | ✅ |
| Create Album | ❌ | ✅ |

### Authorization Middleware

The application uses two separate authorization middleware functions:

**1. authArtist**

- Checks the authentication token.
- Verifies the JWT signature.
- Checks whether the authenticated user's role is `artist`.
- Allows authorized artists to access protected artist routes.

**2. authUser**

- Checks the authentication token.
- Verifies the JWT signature.
- Allows authenticated users with either `user` or `artist` roles to access protected routes.

## Authentication Workflow

1. A user registers with their username, email, and password.
2. The password is hashed using bcryptjs.
3. User information is stored in MongoDB.
4. A JWT is generated containing the user's ID and role.
5. The token is stored in an HTTP cookie.
6. During protected requests, authentication middleware verifies the token.
7. Authorization middleware checks the user's role before allowing access.

## API Endpoints

Base URL:

```text
http://localhost:3000
```

### Authentication Routes

Base path: `/api/auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |

### Music Routes

Base path: `/api/music`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/music/create` | Artist | Upload and create music |
| POST | `/api/music/album` | Artist | Create an album |
| GET | `/api/music/` | User, Artist | Retrieve music |
| GET | `/api/music/albums` | User, Artist | Retrieve albums |

**Note:** Protected routes require a valid authentication cookie.

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/muhammad-alidev55/Role-based-Authorization-.git
```

### 2. Navigate to the Project Directory

```bash
cd Role-based-Authorization-
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

IMAGEKIT_KEY=your_imagekit_private_key
```

Replace the placeholder values with your actual credentials.

### 5. Start the Development Server

```bash
npm run dev
```

The server will run at:

```text
http://localhost:3000
```

## Security Implementation

The project implements several backend security practices:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based route protection.
- Environment variables for sensitive credentials.
- Cookie-based token management.
- Separate authentication and authorization middleware.

## Learning Objectives

This project helped me gain practical experience with:

- Building modular backend applications.
- Implementing JWT authentication.
- Understanding role-based authorization.
- Creating custom Express middleware.
- Working with MongoDB and Mongoose relationships.
- Handling file uploads with Multer.
- Integrating third-party cloud storage services.
- Designing RESTful APIs.

## Author

**Muhammad Ali**

- GitHub: [muhammad-alidev55](https://github.com/muhammad-alidev55)

---

⭐ If you find this project useful, consider giving it a star!