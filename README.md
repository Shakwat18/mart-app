# Mart App

Mart App is a full-stack React and Express project with MongoDB-backed user accounts. The application currently includes a registration/login interface, account-type selection, password hashing, JWT-based verification setup, and email verification messages.

## Features implemented

- React 19 single-page application built with Vite.
- Tailwind CSS 4 styling.
- Customer, retailer, and delivery-person account types.
- Registration and login views at `/register`.
- Client-side required-field and password-length validation.
- Route-aware login and registration forms for `/login` and `/register`.
- Email format, required name, password, and account-type validation.
- Registration API integration using the browser `fetch` API.
- Login API integration with JWT cookie credentials.
- Session restoration from the authenticated backend user.
- Redux user state updates after login and logout.
- Protected session and logout routes.
- Logout cookie clearing and redirect to the login route.
- Success/error toast messages on the registration page.
- Express 5 REST API.
- MongoDB integration through Mongoose.
- Password hashing with bcrypt.
- JWT generation for email verification and login sessions.
- HTTP cookies for login token storage.
- Gmail SMTP email delivery through Nodemailer.
- HTML and plain-text account verification email templates.

## Technology stack

### Frontend

- React 19
- React Router
- Vite 8
- Tailwind CSS 4
- ESLint

### Backend

- Node.js
- Express 5
- MongoDB and Mongoose
- bcrypt
- JSON Web Token
- Nodemailer
- Morgan
- CORS
- cookie-parser
- dotenv

## Project structure

```text
martApp/
|-- backend/
|   |-- config/
|   |   |-- db.js
|   |   `-- nodeMailer.js
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- services/
|   |-- utils/
|   |-- app.js
|   |-- server.js
|   `-- package.json
|-- frontend/
|   |-- service/
|   |-- src/
|   |   |-- page/
|   |   |-- App.jsx
|   |   `-- main.jsx
|   `-- package.json
`-- README.md
```

## Authentication flow

### Registration

1. The user opens `/register`.
2. The registration form validates the name, email, password, and account type.
3. The frontend sends `POST /api/auth/register`.
4. The backend hashes the password and creates a Mongoose user document.
5. The backend creates a JWT containing the user ID and email.
6. The verification token is saved on the user document.
7. Nodemailer sends a verification email containing a frontend verification URL.

### Login

The frontend contains login and registration views at `/:type`. The login endpoint compares credentials and, when successful, creates a JWT and stores it in a `token` cookie.

After a successful login, the frontend requests `GET /api/auth/session`, stores the returned user in Redux, and navigates to `/`.

### Session and logout

- `GET /api/auth/session` requires authentication and returns the current user.
- `GET /api/auth/logOut` clears the authentication cookie.
- The auth middleware accepts a bearer token or the `token` cookie, verifies the JWT, loads the user, and passes control to the next route handler.
- The frontend clears Redux user state after logout and navigates to `/login`.

## API routes

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register a new customer, retailer, or delivery person |
| `POST` | `/api/auth/login` | Authenticate a user |
| `GET` | `/api/auth/session` | Return the authenticated user |
| `GET` | `/api/auth/logOut` | Clear the authentication cookie and end the frontend session |

The backend API base URL used by the frontend is currently `http://localhost:3000`.

## Environment variables

Create `backend/.env` and configure these values:

```env
PORT=3000
MOGO_URL=<MongoDB connection URL>
salt=<bcrypt salt rounds>
JWT_SECRET=<JWT signing secret>
SMTP_USER=<Gmail account used to send email>
SMTP_PASS=<Gmail app password>
FRONTEND_URL=<Frontend verification redirect URL>
```

Do not commit real credentials or rotate them if they were previously committed.

## Local setup

### 1. Install backend dependencies

```powershell
cd backend
npm install
```

### 2. Install frontend dependencies

```powershell
cd ..\frontend
npm install
```

### 3. Start MongoDB-backed backend

```powershell
cd ..\backend
npm run dev
```

The backend starts with the configured `PORT` value.

### 4. Start the frontend

Open another terminal:

```powershell
cd frontend
npm run dev
```

Open the Vite URL shown in the terminal, then visit `/register`.

## Available commands

### Backend

```powershell
npm run dev   # Start with nodemon
npm start     # Start with node
```

### Frontend

```powershell
npm run dev      # Start Vite development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Current development status

The authentication screens, backend authentication routes, session restoration, and logout flow are implemented. The following areas should be verified or completed before production use:

- Backend login credential lookup and password comparison behavior.
- Duplicate-email response handling.
- Remaining protected application routes.
- Email-verification route and verification status update.
- Centralized API base URL configuration.
- Input validation and normalized API errors.
- Automated backend and frontend tests.
