const { sendEmail, esc, EVENT } = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const b = req.body || {};
  const { name, phone, email, age, education, placement, placement2, level, experience, heard, heardOther, availability, why } = b;
  if (!name || name.trim().length < 2) return res.status(400).json({ error: 'Please enter your full name' });
  if (!/^[+\d][\d\s-]{6,}$/.test(phone || '')) return res.status(400).json({ error: 'Please enter a valid phone number' });
  if (!/^\S+@\S+\.\S+$/.test(email || '')) return res.status(400).json({ error: 'Please enter a valid email' });
  if (!placement) return res.status(400).json({ error: 'Please choose where you would like to be placed' });
  if (!heard) return res.status(400).json({ error: 'Please tell us how you heard about us' });
  const to = process.env.ORGANIZER_EMAIL;
  if (!to) return res.status(500).json({ error: 'Not configured' });
  const row = (k, v) => `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top"><b>${k}</b></td><td style="padding:6px 0">${esc(v) || '-'}</td></tr>`;
  const html = `<h2>New paid intern application</h2><table>${row('Name', name)}${row('Phone', phone)}${row('Email', email)}${row('Age group', age)}${row('Education / occupation', education)}${row('First choice placement', placement)}${row('Second choice', placement2)}${row('Experience level', level)}${row('Experience details', experience)}${row('Heard about us', heard === 'Other' && heardOther ? 'Other: ' + heardOther : heard)}${row('Availability', availability)}${row('Why they want to join', why)}</table>`;
  const ok = await sendEmail({ to, subject: `Paid intern application: ${name} (${placement})`, html });
  if (!ok) return res.status(502).json({ error: 'Could not send. Please try again.' });
  await sendEmail({
    to: email,
    subject: 'We received your internship application - Plantain Boy Experience',
    html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;background:#000;color:#FFF4DC;padding:28px;border-radius:16px"><h2 style="color:#FFC700;margin:0 0 10px">Thank you, ${esc(String(name).split(' ')[0])}</h2><p style="line-height:1.6">We have received your application for a paid internship with <b>${esc(EVENT.name)}</b> (${esc(EVENT.dateLabel)}, ${esc(EVENT.venue)}). You applied for: <b>${esc(placement)}</b>.</p><p style="line-height:1.6">Our team will review all applications and contact shortlisted applicants on <b>${esc(phone)}</b> with the next steps.</p><p style="color:#c9a24a;font-size:12px;margin-top:20px">${esc(EVENT.organizer)}</p></div>`,
  });
  res.json({ ok: true });
};
