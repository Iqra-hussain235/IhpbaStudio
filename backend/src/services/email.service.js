const createTransporter = require('../config/mailer');

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const row = (label, value) =>
  value
    ? `<tr><td style="padding:6px 12px;font-weight:600;color:#641E32;vertical-align:top;width:40%;">${escapeHtml(label)}</td><td style="padding:6px 12px;color:#252323;">${escapeHtml(value)}</td></tr>`
    : '';

const buildStudioEmailHtml = (enquiry) => {
  const submitted = enquiry.createdAt
    ? new Date(enquiry.createdAt).toLocaleString('en-GB', { timeZone: 'Asia/Karachi' })
    : new Date().toLocaleString('en-GB', { timeZone: 'Asia/Karachi' });

  const rows = [
    row('Full Name', enquiry.fullName),
    row('Email', enquiry.email),
    row('WhatsApp', enquiry.whatsapp),
    row('Event Type', enquiry.eventType),
    row('Event Date', enquiry.eventDate ? new Date(enquiry.eventDate).toDateString() : ''),
    row('Event Location', enquiry.eventLocation),
    row('Number of Functions', enquiry.numberOfFunctions),
    row('Design Style', enquiry.designStyle),
    row('Colour Theme', enquiry.colourTheme),
    row('Language', enquiry.language),
    row('Invitation Type', enquiry.invitationType),
    row('Instructions', enquiry.instructions),
    row('Attachments', enquiry.attachments?.length ? `${enquiry.attachments.length} file(s) attached` : ''),
    row('Submitted', submitted),
  ].join('');

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#FAF7F2;font-family:Georgia,serif;">
  <div style="max-width:640px;margin:0 auto;padding:32px 16px;">
    <div style="background:#641E32;color:#FAF7F2;padding:28px 32px;border-radius:8px 8px 0 0;">
      <h1 style="margin:0;font-size:22px;letter-spacing:1px;">New Customer Enquiry</h1>
      <p style="margin:6px 0 0;font-size:13px;opacity:0.85;">IHPBA Studio</p>
    </div>
    <div style="background:#FFFFFF;padding:24px 32px;border:1px solid #EDE4D8;border-top:none;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">${rows}</table>
    </div>
    <p style="text-align:center;color:#8a7a68;font-size:12px;margin-top:20px;">
      This enquiry was submitted via the IHPBA Studio website.
    </p>
  </div>
</body>
</html>`;
};

const buildCustomerEmailHtml = (enquiry) => `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#FAF7F2;font-family:Georgia,serif;">
  <div style="max-width:640px;margin:0 auto;padding:32px 16px;">
    <div style="background:#641E32;color:#FAF7F2;padding:28px 32px;border-radius:8px 8px 0 0;">
      <h1 style="margin:0;font-size:22px;letter-spacing:1px;">Thank You, ${escapeHtml(enquiry.fullName)}!</h1>
    </div>
    <div style="background:#FFFFFF;padding:24px 32px;border:1px solid #EDE4D8;border-top:none;">
      <p style="color:#252323;font-size:15px;line-height:1.7;">
        We have received your enquiry for your <strong>${escapeHtml(enquiry.eventType)}</strong> and will get back to you shortly.
      </p>
      <p style="color:#252323;font-size:15px;line-height:1.7;">
        Every celebration deserves a beautiful beginning — we look forward to creating something special for you.
      </p>
      <p style="color:#8a7a68;font-size:13px;">— The IHPBA Studio Team</p>
    </div>
    <p style="text-align:center;color:#8a7a68;font-size:12px;margin-top:20px;">
      <a href="https://www.instagram.com/ihpba_studio" style="color:#641E32;">Instagram</a> · IHPBA Studio
    </p>
  </div>
</body>
</html>`;

const sendEnquiryEmails = async (enquiry) => {
  const transporter = createTransporter();
  const from = process.env.CLIENT_EMAIL_FROM || process.env.SMTP_USER;
  const studioEmail = process.env.STUDIO_EMAIL || process.env.SMTP_USER;

  const info = await transporter.sendMail({
    from,
    to: studioEmail,
    replyTo: enquiry.email,
    subject: 'New Customer Enquiry – IHPBA Studio',
    html: buildStudioEmailHtml(enquiry),
  });

  // Acknowledgement to customer (best-effort)
  try {
    await transporter.sendMail({
      from,
      to: enquiry.email,
      subject: 'We received your enquiry – IHPBA Studio',
      html: buildCustomerEmailHtml(enquiry),
    });
  } catch (err) {
    console.error('Failed to send customer acknowledgement email:', err.message);
  }

  return info;
};

module.exports = { sendEnquiryEmails };
