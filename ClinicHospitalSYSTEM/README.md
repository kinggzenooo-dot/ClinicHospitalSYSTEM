# Rosewell Health — Setup Guide

## Step 1 — Supabase Schema
1. Go to your Supabase Dashboard → SQL Editor → New Query
2. Open `schema.sql` from this folder
3. Copy all contents → Paste → Click Run
4. You should see: `departments` (4 rows) and `appointments` (empty)

## Step 2 — Backend .env
Open `backend/.env` and fill in your 3 values from Supabase:
- SUPABASE_URL      → Dashboard → Settings → API → Project URL
- SUPABASE_KEY      → Dashboard → Settings → API → anon/public key
- DATABASE_URL      → Dashboard → Settings → Database → Transaction mode URI

## Step 3 — Copy your styles.css
Copy your existing `styles.css` into:
```
frontend/css/styles.css
```

## Step 4 — Run the Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend runs at: http://localhost:8000

## Step 5 — Run the Frontend
In a second terminal:
```bash
cd frontend
npx serve .
```
Frontend runs at: http://localhost:3000

## Step 6 — Test the flow
1. Open http://localhost:3000/departments.html → services should load from DB
2. Open http://localhost:3000/appointment.html → fill form → submit
3. Gets redirected to confirmation.html with your booking details
4. Open http://localhost:3000/records.html → your appointment appears

---
API endpoints:
- GET  /departments        → returns all services
- POST /appointments       → creates a booking, returns the new appointment
- GET  /appointments/{id}  → returns one appointment by ID
- GET  /records            → returns all appointments (newest first)
# ClinicHospitalSYSTEM
# ClinicHospitalSYSTEM
# ClinicHospitalSYSTEM
# ClinicHospitalSystem
