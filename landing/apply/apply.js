'use strict';

const form = document.getElementById('apply-form');
const fields = form.querySelector('fieldset');
const statusLine = document.getElementById('application-status');

async function insertRow(table, row) {
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 15000);
  try {
    return await fetch(SUPABASE_URL + '/rest/v1/' + table, {
      method: 'POST',
      credentials: 'omit',
      redirect: 'error',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(row),
      signal: controller.signal
    });
  } finally {
    clearTimeout(deadline);
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (fields.disabled) return;
  const application = {};
  for (const name of ['full_name', 'x_handle', 'skills']) {
    const input = form.elements.namedItem(name);
    application[name] = input.value.trim();
    if (!application[name]) {
      input.value = '';
      input.reportValidity();
      return;
    }
  }
  fields.disabled = true;
  statusLine.textContent = 'Sending your application…';
  let response;
  try {
    response = await insertRow('applications', application);
  } catch {
    // A lost reply can follow a successful insert. Never resend it automatically.
  }
  if (!response?.ok) {
    statusLine.textContent = response && response.status >= 400 && response.status < 500
      ? 'Your application was refused. Your details are still here.'
      : 'We couldn’t confirm whether your application arrived. Your details are still here. Contact @MrGentleman93 on X before sending again.';
    fields.disabled = false;
    return;
  }

  form.reset();
  form.hidden = true;
  statusLine.textContent = 'Application received. If you’re accepted, we’ll send your invite code by DM on X.';
  statusLine.focus();

  const handle = application.x_handle.replace(/^@/, '').toLowerCase();
  // The founder can review saved applications even when the separate notification is unavailable.
  void insertRow('notifications', {
    handle: 'miguelbettencourt74',
    text: application.full_name + ' (@' + handle + ') applied to join PIF.',
    created_at: new Date().toISOString(),
    read: false,
    type: 'founder_application',
    target_type: 'application',
    actor_handle: handle
  }).catch(() => {});
});

if (typeof SUPABASE_URL === 'string' && typeof SUPABASE_ANON_KEY === 'string') {
  fields.disabled = false;
} else {
  statusLine.textContent = 'The staging form is unavailable. Refresh this page to try again.';
}
