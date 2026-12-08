/**
 * Vercel Serverless Function: /api/contact
 * Validates customer inquiries, applies honeypot spam protection,
 * and delivers formatted email notifications via Resend to deshkarprafulla9@gmail.com.
 */
const RECIPIENT_EMAIL = 'prafnikpharmaceutical@gmail.com';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    }
  }
  body = body || {};

  // Honeypot spam check
  if (body.website && String(body.website).trim() !== '') {
    return res.status(400).json({ ok: false, error: 'Submission rejected.' });
  }

  const fullName = String(body.fullName || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const subject = String(body.subject || 'General Inquiry').trim();
  const message = String(body.message || '').trim();

  if (!fullName || fullName.length > 120) {
    return res.status(400).json({ ok: false, error: 'Please enter your full name (max 120 characters).' });
  }
  if (!email || !isValidEmail(email) || email.length > 160) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (phone.length > 40) {
    return res.status(400).json({ ok: false, error: 'Phone number is too long.' });
  }
  if (!message || message.length < 5 || message.length > 4000) {
    return res.status(400).json({ ok: false, error: 'Please enter your inquiry message (5–4000 characters).' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      ok: false,
      error: 'Email service is not configured yet. Please set RESEND_API_KEY in Vercel Environment Variables.'
    });
  }

  const fromAddress = process.env.CONTACT_FROM_EMAIL || 'Prafnik Pharmaceuticals <onboarding@resend.dev>';
  const submittedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short'
  }) + ' IST';

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; color: #253B50; max-width: 600px; margin: 0 auto; border: 1px solid #D6EDF7; border-radius: 10px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #17658F, #278EBA); color: #FFFFFF; padding: 18px 24px;">
        <h2 style="margin: 0; font-size: 18px;">New Customer Inquiry — Prafnik Pharmaceuticals</h2>
      </div>
      <div style="padding: 20px 24px; background: #FFFFFF;">
        <p style="margin: 0 0 12px;"><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>
        <p style="margin: 0 0 12px;"><strong>Email Address:</strong> ${escapeHtml(email)}</p>
        <p style="margin: 0 0 12px;"><strong>Phone Number:</strong> ${escapeHtml(phone || 'Not provided')}</p>
        <p style="margin: 0 0 12px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p style="margin: 0 0 12px;"><strong>Submitted At:</strong> ${escapeHtml(submittedAt)}</p>
        <hr style="border: none; border-top: 1px solid #D6EDF7; margin: 16px 0;" />
        <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
        <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [RECIPIENT_EMAIL],
        reply_to: email,
        subject: `[Prafnik Inquiry] ${subject} — ${fullName}`,
        html: htmlContent
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return res.status(502).json({
        ok: false,
        error: data.message || 'Email delivery service rejected the request.'
      });
    }

    return res.status(200).json({ ok: true, id: data.id || null });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: 'Unable to reach email delivery service. Please try again later.'
    });
  }
};
