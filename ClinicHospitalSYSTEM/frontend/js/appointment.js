// ─────────────────────────────────────────────
//  Ganzon Clinic — appointment.js
// ─────────────────────────────────────────────

// Pre-select service if coming from departments page
(function prefillService() {
  const params = new URLSearchParams(window.location.search);
  const service = params.get('service');
  if (service) {
    const select = document.getElementById('serviceCode');
    if (select) select.value = service;
  }
})();

document.getElementById('appointment-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const btn = e.target.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Submitting…';

  setStatus('appointment-status', 'neutral', 'Processing…', 'Submitting your appointment request.');

  const payload = {
    patient_name:       document.getElementById('patientName').value.trim(),
    patient_email:      document.getElementById('patientEmail').value.trim(),
    service_code:       document.getElementById('serviceCode').value,
    appointment_date:   document.getElementById('appointmentDate').value,
    sessions_requested: parseInt(document.getElementById('sessionsRequested').value, 10),
    card_number:        document.getElementById('cardNumber').value.trim(),
  };

  try {
    const data = await apiFetch('/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    // ── FIX: persist the returned appointment so confirmation.html
    //         can read it even if the query-string is stripped ──────
    sessionStorage.setItem('lastAppointment', JSON.stringify(data));

    setStatus('appointment-status', 'success',
      '✓ Appointment confirmed!',
      `Transaction ID: ${data.transaction_id} — redirecting…`
    );

    setTimeout(() => {
      window.location.href = `confirmation.html?id=${data.id}`;
    }, 1200);

  } catch (err) {
    setStatus('appointment-status', 'error',
      'Submission failed',
      err.message || 'Please check your details and try again.'
    );
    btn.disabled = false;
    btn.textContent = 'Confirm Appointment';
  }
});