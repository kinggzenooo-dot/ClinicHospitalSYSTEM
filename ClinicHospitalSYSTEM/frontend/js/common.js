// ─────────────────────────────────────────────
//  Ganzon Clinic — common.js
// ─────────────────────────────────────────────

const API_BASE = 'http://localhost:8000';

async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `HTTP ${res.status}`);
  }
  return res.json();
}

function setStatus(elementId, type, title, message) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.className = `status-card ${type}`;
  el.innerHTML = `<strong>${title}</strong><p>${message}</p>`;
}

const SERVICE_LABELS = {
  WELLNESS:      'Wellness Consultation',
  PEDIATRICS:    'Pediatrics Visit',
  CARDIOLOGY:    'Cardiology Review',
  WOMENS_HEALTH: "Women's Health Consultation",
};