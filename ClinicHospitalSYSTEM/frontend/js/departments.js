// ─────────────────────────────────────────────
//  Rosewell Health — departments.js
// ─────────────────────────────────────────────

async function loadDepartments() {
  setStatus('services-status', 'neutral', 'Loading clinic availability…', 'Fetching service information.');

  try {
    const data = await apiFetch('/departments');

    if (!data.length) {
      setStatus('services-status', 'neutral', 'No services found', 'Check back later or contact the clinic.');
      return;
    }

    setStatus('services-status', 'success', `${data.length} services available`, 'Select a service below to book an appointment.');

    document.getElementById('services-list').innerHTML = data.map(dept => `
      <article class="service-card">
        <div class="service-card__header">
          <span class="eyebrow">${dept.code}</span>
          <h3>${dept.name}</h3>
        </div>
        <p>${dept.description || ''}</p>
        <div class="service-card__meta">
          <span><strong>Clinician:</strong> ${dept.clinician || '—'}</span>
          <span><strong>Fee:</strong> ₱${parseFloat(dept.fee || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</span>
          <span><strong>Hours:</strong> ${dept.available_windows || '—'}</span>
        </div>
        <a class="btn btn-primary" href="/appointment.html?service=${dept.code}">Book This Service</a>
      </article>
    `).join('');

  } catch (err) {
    setStatus('services-status', 'error',
      'Failed to load services',
      `Backend may be offline. ${err.message}`
    );
  }
}

loadDepartments();
