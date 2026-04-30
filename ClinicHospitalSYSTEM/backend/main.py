import uuid
from datetime import datetime
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel, ConfigDict
from typing import List, Optional

import models
from database import get_db, engine

# Auto-create tables on startup (safe to run multiple times)
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Rosewell Health API", version="1.0.0")

# ── CORS — allows the frontend to call this backend ──────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],        # In production, replace with your frontend URL
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Pydantic schemas ─────────────────────────────────────────────────────────

class AppointmentCreate(BaseModel):
    patient_name: str
    patient_email: str
    service_code: str
    appointment_date: str
    sessions_requested: int = 1
    card_number: str           # Demo only — not stored in DB


class AppointmentResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    patient_name: str
    patient_email: str
    service_code: str
    appointment_date: str
    sessions_requested: int
    transaction_id: str
    created_at: Optional[datetime] = None


# ── Routes ───────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"status": "Rosewell Health API is running"}


@app.get("/departments")
def get_departments(db: Session = Depends(get_db)):
    return db.query(models.Department).all()


@app.post("/appointments", response_model=AppointmentResponse)
def create_appointment(data: AppointmentCreate, db: Session = Depends(get_db)):
    transaction_id = f"TXN-{uuid.uuid4().hex[:10].upper()}"

    appointment = models.Appointment(
        patient_name       = data.patient_name,
        patient_email      = data.patient_email,
        service_code       = data.service_code,
        appointment_date   = data.appointment_date,
        sessions_requested = data.sessions_requested,
        transaction_id     = transaction_id,
        # card_number is intentionally NOT stored
    )

    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    return appointment


@app.get("/appointments/{id}", response_model=AppointmentResponse)
def get_appointment(id: int, db: Session = Depends(get_db)):
    appt = db.query(models.Appointment).filter(models.Appointment.id == id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return appt


@app.get("/records", response_model=List[AppointmentResponse])
def get_records(db: Session = Depends(get_db)):
    return (
        db.query(models.Appointment)
        .order_by(models.Appointment.created_at.desc())
        .all()
    )
