# Code Review Assistant

AI-powered code review web app (Groq-compatible).

## What it does
- Upload your source file
- Backend sends code to Groq with a strict audit prompt
- Returns structured review (Bugs, Security, Smells, Performance, Suggestions, Fixed code)

## Tech
- Backend: Node.js + Express
- LLM: Groq (OpenAI-compatible)
- Frontend: React + Vite

## Run (local)
1. Backend
   - `cd backend`
   - `npm install`
   - copy `.env.example` → `.env` and fill `GROQ_API_KEY`
   - `npm run dev`

2. Frontend
   - `cd frontend`
   - `npm install`
   - `npm run dev`

Open frontend on the port Vite shows (usually http://localhost:5173) and make sure backend at http://localhost:5000.

## Submission
Follow assignment submission guidelines: branch `main`, public repo.

Included PDFs:
- _Code Review Assistant_ 10 (1).pdf
- Assignment Submission Usage Guidelines (4).pdf
