# QuizeHub

A full-stack quiz application to test your knowledge in Physics (and more categories coming soon!).

## Project Structure

```
QuizeHub/
├── frontend/          # Frontend (HTML/CSS/JS)
│   ├── index.html     # Main page with auth, quiz, results, leaderboard
│   ├── style.css      # Responsive styles
│   └── script.js      # Frontend logic with API integration
├── backend/           # Node.js/Express backend
│   ├── server.js      # Express server entry point
│   ├── config/
│   │   └── db.js      # MongoDB connection
│   ├── models/
│   │   ├── User.js        # User model (auth, stats)
│   │   ├── Question.js    # Question model (categories, difficulty)
│   │   └── QuizSession.js # Quiz session tracking
│   ├── controllers/
│   │   ├── authController.js     # Register, login, profile
│   │   ├── questionController.js # CRUD for questions
│   │   └── quizController.js     # Quiz sessions, results, leaderboard
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── questionRoutes.js
│   │   └── quizRoutes.js
│   ├── middleware/
│   │   └── auth.js    # JWT authentication middleware
│   ├── seeds/
│   │   └── seedQuestions.js  # Seed 20 physics questions
│   ├── package.json
│   └── .env.example
└── .gitignore
```

## Features

- **User Authentication** — Register, login with JWT tokens, guest play mode
- **Quiz Engine** — Timed quizzes with randomized questions from the database
- **Multiple Categories** — Expandable category system (Physics included)
- **Difficulty Levels** — Easy, medium, hard questions
- **Results & Grading** — Score tracking, grade calculation (A+ to D), detailed review
- **Leaderboard** — Global rankings by total score
- **Quiz History** — Personal quiz history for logged-in users
- **Rate Limiting** — API rate limiting for security
- **Responsive Design** — Works on desktop and mobile

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |

### Questions
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/questions` | Get questions (with optional `count`, `category`, `difficulty` query params) | No |
| GET | `/api/questions/categories` | Get all categories | No |
| GET | `/api/questions/:id` | Get question by ID | No |
| POST | `/api/questions` | Create a question | Yes |
| PUT | `/api/questions/:id` | Update a question | Yes |
| DELETE | `/api/questions/:id` | Delete a question | Yes |

### Quiz
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/quiz/start` | Start a new quiz session | Yes |
| POST | `/api/quiz/submit` | Submit quiz answers | Yes |
| GET | `/api/quiz/history` | Get user's quiz history | Yes |
| GET | `/api/quiz/session/:id` | Get specific session details | Yes |
| GET | `/api/quiz/leaderboard` | Get leaderboard | No |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |

## Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) (local or Atlas)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Ishan4511/QuizeHub.git
   cd QuizeHub
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

4. Seed the database with physics questions:
   ```bash
   npm run seed
   ```

5. Start the server:
   ```bash
   # Development (with auto-reload)
   npm run dev

   # Production
   npm start
   ```

6. Open your browser and navigate to `http://localhost:5000`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/quizehub` |
| `JWT_SECRET` | Secret key for JWT tokens | (required) |
| `JWT_EXPIRE` | Token expiration time | `7d` |
