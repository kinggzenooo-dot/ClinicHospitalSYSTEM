// ─────────────────────────────────────────────
//  Rosewell Health — records.js
// ─────────────────────────────────────────────

async function loadRecords() {
  setStatus('records-status', 'neutral', 'Loading records…', 'Fetching saved appointment entries.');

  try {
    const data = await apiFetch('/records');

    document.getElementById('records-count').textContent = data.length;

    if (!data.length) {
      document.getElementById('latest-patient').textContent = 'No records yet';
      document.getElementById('latest-service').textContent = 'Once a booking is completed, the most recent entry appears here.';
      setStatus('records-status', 'neutral', 'No records found', 'Book an appointment to see records here.');
      document.getElementById('records-list').innerHTML = `
        <p style="padding:2rem;color:#888;">No appointments have been booked yet.</p>`;
      return;
    }

    // Latest record (first item — ordered by created_at DESC)
    const latest = data[0];
    document.getElementById('latest-patient').textContent = latest.patient_name;
    document.getElementById('latest-service').textContent = SERVICE_LABELS[latest.service_code] || latest.service_code;

    setStatus('records-status', 'success',
      `${data.length} record${data.length > 1 ? 's' : ''} found`,
      'All confirmed bookings are listed below.'
    );

    document.getElementById('records-list').innerHTML = data.map(r => {
      const bookedAt = r.created_at
        ? new Date(r.created_at).toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' })
        : '—';

      return `
        <article class="record-card">
          <div class="record-card__header">
            <div>
              <strong>${r.patient_name}</strong>
              <small>${r.patient_email}</small>
            </div>
            <span class="eyebrow">ID #${r.id}</span>
          </div>
          <div class="record-card__body">
            <span><strong>Service:</strong> ${SERVICE_LABELS[r.service_code] || r.service_code}</span>
            <span><strong>Date:</strong> ${r.appointment_date}</span>
            <span><strong>Sessions:</strong> ${r.sessions_requested}</span>
            <span><strong>Transaction:</strong> ${r.transaction_id}</span>
            <span><strong>Booked:</strong> ${bookedAt}</span>
          </div>
        </article>`;
    }).join('');

  } catch (err) {
    setStatus('records-status', 'error',
      'Failed to load records',
      `Backend may be offline. ${err.message}`
    );
  }
}

loadRecords();
