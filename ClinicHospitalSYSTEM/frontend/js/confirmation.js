// ─────────────────────────────────────────────
//  Ganzon Clinic — confirmation.js
// ─────────────────────────────────────────────

async function loadConfirmation() {
  // ── 1. Try to get the appointment ID from the URL ────────────────
  const search = window.location.search
    || (window.location.hash.includes('?') ? '?' + window.location.hash.split('?')[1] : '');
  const id = new URLSearchParams(search).get('id');

  setStatus('confirmation-status', 'neutral', 'Loading summary…', 'Retrieving your appointment details.');

  try {
    let d;

    if (id) {
      // ── 2a. ID in URL — fetch fresh from the API ─────────────────
      d = await apiFetch(`/appointments/${id}`);
    } else {
      // ── 2b. No ID in URL — use the data saved by appointment.js ──
      const stored = sessionStorage.getItem('lastAppointment');
      if (!stored) {
        setStatus('confirmation-status', 'error',
          'No appointment ID found',
          'Please book an appointment first.'
        );
        return;
      }
      d = JSON.parse(stored);
      // Don't remove it yet so a page-refresh still works
    }

    // Clear the session entry now that we have the data
    sessionStorage.removeItem('lastAppointment');

    setStatus('confirmation-status', 'success',
      '✓ Appointment Confirmed',
      `Reference ID: #${d.id} — Transaction: ${d.transaction_id}`
    );

    const bookedAt = d.created_at
      ? new Date(d.created_at).toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' })
      : '—';

    const formattedDate = d.appointment_date
      ? new Date(d.appointment_date + 'T00:00:00').toLocaleDateString('en-PH', { dateStyle: 'long' })
      : '—';

    document.getElementById('appointment-summary').innerHTML = `
      <div class="summary-item"><span>Patient Name</span>       <strong>${d.patient_name}</strong></div>
      <div class="summary-item"><span>Email Address</span>      <strong>${d.patient_email}</strong></div>
      <div class="summary-item"><span>Healthcare Service</span> <strong>${SERVICE_LABELS[d.service_code] || d.service_code}</strong></div>
      <div class="summary-item"><span>Appointment Date</span>   <strong>${formattedDate}</strong></div>
      <div class="summary-item"><span>Sessions Booked</span>    <strong>${d.sessions_requested}</strong></div>
      <div class="summary-item"><span>Transaction ID</span>     <strong>${d.transaction_id}</strong></div>
      <div class="summary-item"><span>Booked At</span>          <strong>${bookedAt}</strong></div>
    `;

  } catch (err) {
    setStatus('confirmation-status', 'error',
      'Failed to load appointment',
      `Could not retrieve details. ${err.message}`
    );
  }
}

loadConfirmation();