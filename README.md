# DevFlow - Developer Q&A Platform

A production-ready Developer Q&A Platform with AI-powered moderation, rate limiting, and admin analytics.

## Features
- **AI Moderation**: Automatically flags abusive content using Google Gemini API.
- **RBAC**: Guest, User, and Admin roles with matching permissions.
- **Rate Limiting**: Login attempts and action throttling (posts/replies).
- **Admin Panel**: Comprehensive dashboard with user management and spam queue.
- **Modern UI**: Built with React, Tailwind CSS, and Framer Motion for a premium feel.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Axios, Lucide Icons.
- **Backend**: Node.js, Express, MongoDB (Mongoose).
- **AI**: Google Generative AI (Gemini).
- **Auth**: JWT with bcrypt hashing.

## Setup Instructions

### 1. Backend Setup
1. Navigate to `/server`.
2. Install dependencies: `npm install`.
3. Create a `.env` file based on the provided placeholders:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_secret
   GEMINI_API_KEY=your_gemini_key
   ```
4. Start the server: `npm run dev` (uses nodemon).

### 2. Frontend Setup
1. Navigate to `/client`.
2. Install dependencies: `npm install`.
3. Start the dev server: `npm run dev`.
4. Open your browser at `http://localhost:5173`.

## Environment Variables
- `MONGO_URI`: Your MongoDB connection string.
- `JWT_SECRET`: Secret key for signing tokens.
- `GEMINI_API_KEY`: API key from Google AI Studio.
- `VITE_API_URL`: (Optional) Base URL for the backend API.

## Security Features
- Rate limiting on login (10 attempts / 5 mins).
- Action limiting (5 posts+replies / min).
- Password hashing with bcrypt.
- JWT-based protected routes.
- Automatic account blocking after 3 abuse offenses.
