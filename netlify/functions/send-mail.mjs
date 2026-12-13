import { Resolver } from 'dns/promises';
import nodemailer from 'nodemailer';
import { Pool } from 'pg';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json',
};

const esc = (v = '') =>
  String(v).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );

// Uses Cloudflare/Google DNS only as fallback when local router DNS drops Neon CNAMEs.
async function connectPool() {
  const host = (process.env.PGHOST || '').trim();
  const database = (process.env.PGDATABASE || '').trim();
  const user = (process.env.PGUSER || '').trim();
  const password = process.env.PGPASSWORD || '';
  if (!host || !database || !user || !password) return null;

  let targetHost = host;
  try {
    const r = new Resolver();
    r.setServers(['1.1.1.1', '8.8.8.8']);
    const [ip] = await r.resolve4(host);
    if (ip) targetHost = ip;
  } catch {
    // Fall back to default OS DNS
  }

  return new Pool({
    host: targetHost,
    port: Number(process.env.PGPORT || 5432),
    database,
    user,
    password,
    connectionTimeoutMillis: 10000,
    ssl: { rejectUnauthorized: false, servername: host },
  });
}

function buildEmailHtml({ name, phone, email, goal, source, time }) {
  return `<!DOCTYPE html>
<html>
<body style="margin:0;padding:24px 12px;background:#F3F5F8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0B1221;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;overflow:hidden;">
    <tr><td style="height:4px;background:linear-gradient(90deg,#0B1221,#F94D1E);"></td></tr>
    <tr>
      <td style="padding:24px 28px 18px;border-bottom:1px solid #F1F5F9;">
        <div style="font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#F94D1E;margin-bottom:6px;">
          ManageMax &bull; New Client Lead
        </div>
        <h1 style="margin:0;font-size:22px;font-weight:700;color:#0B1221;">${esc(name)}</h1>
        <p style="margin:6px 0 0;font-size:12px;color:#64748B;">${esc(source)} &bull; ${esc(time)} IST</p>
      </td>
    </tr>
    <tr>
      <td style="padding:20px 28px;">
        <div style="padding:14px 16px;background:#FFF8F5;border-left:3px solid #F94D1E;border-radius:0 8px 8px 0;font-size:15px;line-height:1.5;margin-bottom:18px;">
          ${esc(goal)}
        </div>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:6px 16px;">
          <tr><td style="padding:9px 0;color:#64748B;width:110px;">Name</td><td style="padding:9px 0;font-weight:600;">${esc(name)}</td></tr>
          ${phone ? `<tr><td style="padding:9px 0;border-top:1px solid #E2E8F0;color:#64748B;">Phone</td><td style="padding:9px 0;border-top:1px solid #E2E8F0;font-weight:600;"><a href="tel:${esc(phone)}" style="color:#0B1221;text-decoration:none;">${esc(phone)}</a></td></tr>` : ''}
          ${email ? `<tr><td style="padding:9px 0;border-top:1px solid #E2E8F0;color:#64748B;">Email</td><td style="padding:9px 0;border-top:1px solid #E2E8F0;"><a href="mailto:${esc(email)}" style="color:#F94D1E;font-weight:600;text-decoration:none;">${esc(email)}</a></td></tr>` : ''}
          <tr><td style="padding:9px 0;border-top:1px solid #E2E8F0;color:#64748B;">Source</td><td style="padding:9px 0;border-top:1px solid #E2E8F0;">${esc(source)}</td></tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export const handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: CORS, body: '' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers: CORS, body: '{"ok":false}' };

  let data = {};
  try {
    data = JSON.parse(event.body || '{}');
  } catch {
    return { statusCode: 400, headers: CORS, body: '{"ok":false,"error":"Invalid JSON"}' };
  }

  const f = data.fields || data;
  const fallback = String(f['Email / Phone'] || '').trim();
  const name = String(f.Name || f.Candidate || f.name || '').trim();
  const phone = String(f.Phone || f.phone || (!fallback.includes('@') ? fallback : '')).trim();
  const email = String(f.Email || f.email || (fallback.includes('@') ? fallback : '')).trim();
  const goal = String(f.Goal || f.Track || f.goal || '').trim();
  const source = String(f.Source || f.source || 'Website').trim();

  if (!name && !phone && !email) {
    return { statusCode: 400, headers: CORS, body: '{"ok":false,"error":"Missing contact fields"}' };
  }

  const time = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date());

  const subject = String(data.subject || `New Client Inquiry: ${name}`).replace(/[\r\n]+/g, ' ');
  const smtpHost = (process.env.SMTP_HOST || '').trim();
  const smtpUser = (process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const mailTo = (process.env.MAIL_TO || 'info@managemax.in').trim();

  if (!smtpHost || !smtpUser || !smtpPass) {
    return { statusCode: 500, headers: CORS, body: '{"ok":false,"error":"Missing SMTP config"}' };
  }

  // 1. Send email
  const sendEmail = nodemailer
    .createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE !== 'false',
      auth: { user: smtpUser, pass: smtpPass },
    })
    .sendMail({
      from: `"${process.env.MAIL_FROM_NAME || 'ManageMax Website'}" <${smtpUser}>`,
      to: mailTo,
      ...(email ? { replyTo: email } : {}),
      subject,
      text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nGoal: ${goal}\nSource: ${source}`,
      html: buildEmailHtml({ name, phone, email, goal, source, time }),
    });

  // 2. Save to Neon PostgreSQL
  const saveDb = (async () => {
    const pool = await connectPool();
    if (!pool) return false;
    try {
      await pool.query(
        `CREATE TABLE IF NOT EXISTS leads (
          id BIGSERIAL PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          source TEXT NOT NULL,
          subject TEXT NOT NULL,
          name TEXT NOT NULL,
          contact TEXT NOT NULL,
          email TEXT NOT NULL DEFAULT '',
          phone TEXT NOT NULL DEFAULT '',
          goal TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'new',
          notes TEXT NOT NULL DEFAULT ''
        );`
      );
      await pool.query(
        `INSERT INTO leads (source, subject, name, contact, email, phone, goal)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [source, subject, name, [phone, email].filter(Boolean).join(' · '), email, phone, goal]
      );
      return true;
    } finally {
      await pool.end().catch(() => {});
    }
  })();

  const [mailRes, dbRes] = await Promise.allSettled([sendEmail, saveDb]);
  const emailSent = mailRes.status === 'fulfilled';
  const dbSaved = dbRes.status === 'fulfilled' && dbRes.value === true;

  if (!emailSent) console.error('Mail error:', mailRes.reason);
  if (dbRes.status === 'rejected') console.error('DB error:', dbRes.reason);

  return {
    statusCode: emailSent ? 200 : 500,
    headers: CORS,
    body: JSON.stringify({ ok: emailSent, emailSent, dbSaved }),
  };
};
