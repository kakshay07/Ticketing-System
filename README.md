# Onboarding Ticketing System

A full-stack internal ticketing system built with FastAPI (Backend), Next.js (Frontend), and PostgreSQL.

Getting started here...

 #1. Database Setup
- Ensure PostgreSQL is installed and running.
- Create a database named `tickets_db`.
- (Optional) If using Docker: `docker run --name postgres-db -e POSTGRES_PASSWORD=yourpass -p 5432:5432 -d postgres`

#2. Backend Setup
1. Navigate to backend: `cd backend`
2. Create virtual environment: `python -m venv venv`
3. Activate venv: `venv\Scripts\activate` (Windows) or `source venv/bin/activate` (Mac/Linux)
4. Install dependencies: `pip install -r requirements.txt`
5. Configure environment: Create a `.env` file and add `DATABASE_URL=postgresql://postgres:password@localhost:5432/tickets_db`
6. Run migrations/seed: `python seed.py`
7. Start server: `uvicorn app.main:app --reload`

#3. Frontend Setup
1. Navigate to frontend: `cd frontend`
2. Install dependencies: `npm install`
3. Configure environment: Create `.env.local` and add `NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1`
4. Start development server: `npm run dev`
