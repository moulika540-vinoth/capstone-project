# Smart Study Planner
MERN app to plan study sessions, see reminders and track daily progress.

## Live Link
Live link: https://capstone-project-1-y4y2.onrender.com

## Features
Register/login/logout, add/view/edit/delete sessions, complete/pending toggle, Due Now and Overdue labels, daily progress, private data per user.

## Technologies
MongoDB Atlas, Mongoose, Express, React (Vite), React Router, Node.js, JWT, bcrypt

## Setup
1. `cd server`, copy `.env.example` to `.env`, fill it, `npm install`, `npm run dev`
2. `cd client`, copy `.env.example` to `.env`, `npm install`, `npm run dev`

## Environment variables
Server: PORT, MONGO_URI, JWT_SECRET, CLIENT_URL. Client: VITE_API_URL

## API endpoints
| Method | Path | Login needed |
|---|---|---|
| POST | /api/auth/register | No |
| POST | /api/auth/login | No |
| GET, POST | /api/sessions | Yes |
| GET, PUT, DELETE | /api/sessions/:id | Yes |

## Test login
(register a demo account and write it here)

## AI prompts used
1. Prompt: ... / What I changed or checked: ...
2. Prompt: ... / What I changed or checked: ...
3. Prompt: ... / What I changed or checked: ...
