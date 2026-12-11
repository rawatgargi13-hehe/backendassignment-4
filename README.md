# 🔐 Secure Connect Platform

### A Secure Backend Communication & Authentication System

---

## 📌 About the Project

Secure Connect Platform is a backend application designed to provide secure user authentication, role-based access control, protected note management, and real-time communication.

It uses modern backend technologies such as Node.js, Express.js, MongoDB, JWT, bcrypt and Socket.IO to demonstrate secure and organized backend development.

## 🎯 Objectives

- Implement secure user registration and login.
- Protect passwords using bcrypt hashing.
- Generate and verify JWT authentication tokens.
- Implement Role-Based Access Control (RBAC).
- Develop secure CRUD operations for notes.
- Enable real-time messaging using Socket.IO.
- Understand event-driven programming using EventEmitter.

## ✨ Key Features

| Feature | Description |
|---|---|
| 🔐 Authentication | Secure signup and login |
| 🔒 Password Hashing | Password protection using bcrypt |
| 🪪 JWT | Token-based authentication |
| 🛡️ Protected Routes | Access restricted to authenticated users |
| 👥 RBAC | Role-based authorization |
| 📝 Notes API | Create, read, update and delete notes |
| 💬 Real-Time Chat | Instant messaging using Socket.IO |
| ⚡ EventEmitter | Event-driven message handling |
| 🗄️ MongoDB | Database integration |

## 🧠 Technical Concepts

**1. Authentication:** Verifies the identity of users before granting access to the application.

**2. Password Hashing:** bcrypt converts passwords into secure hashes before storing them in the database.

**3. JWT Authentication:** JSON Web Tokens allow authenticated users to access protected API routes.

**4. Middleware & RBAC:** Middleware verifies tokens and controls access according to user roles.

**5. CRUD Operations:** The Notes API supports Create, Read, Update and Delete operations.

**6. Socket.IO:** Enables real-time, bidirectional communication between clients and the server.

**7. EventEmitter:** Handles application events, including chat message logging.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| bcrypt | Password hashing |
| JWT | Authentication |
| Socket.IO | Real-time communication |
| dotenv | Environment configuration |
| HTML | Chat testing interface |

## 📂 Project Structure

```text
secure-connect-platform/
│
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── notesController.js
├── events/
│   └── eventEmitter.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── User.js
│   └── Note.js
├── routes/
│   ├── authRoutes.js
│   └── notesRoutes.js
├── socket/
│   └── chat.js
│
├── .env
├── .gitignore
├── chat-test.html
├── package.json
├── package-lock.json
└── server.js
```

## ⚙️ Installation & Setup

**Prerequisites:** Node.js, MongoDB and Git.

**1. Clone the repository**

```bash
git clone https://github.com/rawatgargi13-hehe/backendassignment-4.git
```

**2. Open the project folder**

```bash
cd backendassignment-4
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

**5. Start the server**

```bash
npm start
```

Expected output:

```text
MongoDB Connected Successfully!
Server running on port 5000
```

## 🔗 API Documentation

Base URL: `http://localhost:5000`

### 🔐 Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Login and generate JWT |

### 📝 Notes Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Retrieve notes |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |
| GET | `/api/notes/admin` | Admin-only access |

**Authorization:** Protected routes require a valid JWT.

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## 💬 Real-Time Communication

Socket.IO enables clients to exchange messages instantly. When a client sends a message, the server receives it, triggers an EventEmitter event for logging, and broadcasts the message to connected clients.

The `chat-test.html` file provides a simple interface for testing this functionality.

## 🧪 Testing & Verification

The following functionalities were tested successfully:

- ✅ User registration and login.
- ✅ Password hashing and JWT generation.
- ✅ Protected route authentication.
- ✅ Unauthorized access rejection.
- ✅ Role-based access control.
- ✅ Complete Notes CRUD operations.
- ✅ Real-time chat communication.
- ✅ EventEmitter message logging.
- ✅ MongoDB connectivity.

## 🚀 Learning Outcomes

This project provided practical experience in REST API development, authentication, authorization, database integration, CRUD operations, real-time communication and event-driven programming.

## 🔮 Future Scope

- User profile management.
- Real-time notifications.
- Private messaging.
- File sharing.
- Admin dashboard.
- Cloud deployment.

  <br/>
  <i>Built with learning, logic and technology. 💻✨</i>
</p>
