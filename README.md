# Full-Stack Authentication System

A complete MERN stack authentication system featuring Node.js, Express, MongoDB, and React.js (Vite). It uses JSON Web Tokens (JWT) for secure user authentication and bcrypt for password hashing.

## Features

- **User Registration**: Create a new account with validation.
- **User Login**: Secure authentication flow with token generation.
- **Protected Routes**: Dashboard accessible only to authenticated users.
- **Responsive UI**: Modern, premium UI design using glassmorphism and dark mode.
- **State Management**: Centralized React Context for global auth state.
- **Password Visibility**: Toggle to show/hide password during input.
- **Error Handling**: Displays API-provided user-friendly error messages.

## Technologies Used

- **Frontend**: React.js, Vite, Axios, React Router v6, custom CSS.
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs.

---

## Getting Started

### Prerequisites
- Node.js installed locally.
- MongoDB running locally on port `27017` (or modify `backend/.env` to use an Atlas connection string).

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   cd <repository-directory>
   ```

2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   *The server will run on http://localhost:5000*

3. **Setup Frontend:**
   ```bash
   # Open a new terminal window
   cd frontend
   npm install
   npm run dev
   ```
   *The React app will open via Vite (usually http://localhost:5173)*

### Environment Variables (.env)

The `backend/.env` file is preconfigured for local use:
```env
MONGO_URI=mongodb://127.0.0.1:27017/auth_system
PORT=5000
JWT_SECRET=super_secret_jwt_key_12345!
```

Ensure MongoDB is running, then run both servers to test the application.
