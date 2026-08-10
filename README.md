# 📝 MERN Todo App

A full-stack Todo application built with the **MERN stack**. The application supports both **Guest Mode** and **Logged-in Mode**, allowing users to manage todos locally without an account or securely save their todos to their account after logging in.

## 🚀 Features

- 👤 Guest Mode
- 🔐 User registration
- 🔑 User login with JWT authentication
- 👤 User-specific todos
- 💾 Local todo storage for guests
- ☁️ MongoDB todo storage for logged-in users
- ➕ Create todos
- ✏️ Update todos
- ✅ Mark todos as completed
- 🗑️ Delete todos
- 📅 Automatic `createdAt` and `updatedAt` timestamps
- 🔒 Protected backend routes
- 📱 Responsive UI
- 🔔 Toast notifications

## 👥 Two Application Modes

### 🧑 Guest Mode

Users can use the Todo application **without creating an account**.

In Guest Mode:

```text
User
 ↓
Create Todo
 ↓
Todo stored locally
 ↓
Can create / update / complete / delete todos
```

Guest todos are managed on the frontend and are not stored in the MongoDB database.

### 🔐 Logged-in Mode

Users can register or log in to their account.

In Logged-in Mode:

```text
User Login
    ↓
JWT Token
    ↓
Create Todo
    ↓
Backend verifies user
    ↓
Todo stored in MongoDB
    ↓
Todo linked to user's userId
```

Each user's todos are associated with their `userId`, ensuring that users only retrieve and manage their own todos.

## 🛠️ Technologies Used

### Frontend

- React.js
- Tailwind CSS
- Axios
- React Toastify

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- CORS
- dotenv

## 📂 Project Structure

```text
todo-app/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Go to the project directory

```bash
cd todo-app
```

### 3. Install frontend dependencies

```bash
cd frontend
npm install
```

### 4. Install backend dependencies

```bash
cd ../backend
npm install
```

## 🔐 Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Do **not** upload your `.env` file to GitHub.

Add the following to `.gitignore`:

```text
.env
node_modules
```

## ▶️ Running the Project

### Start the Backend

```bash
cd backend
npm run dev
```

### Start the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

The frontend will be available at the local URL provided by Vite.

## 🔐 Authentication Flow

The application uses JWT-based authentication for logged-in users.

```text
Register / Login
       ↓
Backend verifies user
       ↓
JWT Token
       ↓
Frontend stores token
       ↓
Protected Todo API
       ↓
Backend verifies JWT
       ↓
User's Todos
```

## 🗄️ Todo Data

Logged-in user todos contain:

```js
{
  (userId, title, completed, createdAt, updatedAt);
}
```

Mongoose automatically manages `createdAt` and `updatedAt` using:

```js
{
  timestamps: true;
}
```

## 🔄 CRUD Operations

The application supports complete CRUD functionality:

| Operation          | Guest Mode | Logged-in Mode |
| ------------------ | ---------- | -------------- |
| Create Todo        | ✅         | ✅             |
| View Todos         | ✅         | ✅             |
| Update Todo        | ✅         | ✅             |
| Complete Todo      | ✅         | ✅             |
| Delete Todo        | ✅         | ✅             |
| MongoDB Storage    | ❌         | ✅             |
| User-specific Data | ❌         | ✅             |
| JWT Authentication | ❌         | ✅             |

## 🎯 Project Goals

This project was built to practice and understand full-stack MERN development, including:

- React frontend development
- REST API development
- MongoDB database operations
- CRUD operations
- User registration and login
- JWT authentication and authorization
- Protected API routes
- User-specific database records
- Frontend and backend integration
- Handling both guest and authenticated users

## 📸 Screenshots

Add screenshots of the application here.

```text
Add your screenshots here
```

## 🔮 Future Improvements

- [ ] Todo search
- [ ] Todo filtering
- [ ] Todo categories
- [ ] Due dates
- [ ] Dark mode
- [ ] Drag-and-drop Todo ordering
- [ ] Deployment

## 👨‍💻 Author

**Subash**

Built with the MERN stack.
