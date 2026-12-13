import nodemailer from 'nodemailer';
import { Pool } from 'pg';

const DEFAULT_ALLOWED_ORIGINS = [
  'https://managemax.in',
  'https://www.managemax.in',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:8888',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

let pgPool = null;
let tableReady = false;

function getPgPool() {
  const connectionString = (process.env.DATABASE_URL || '').trim();
  const pgHost = (process.env.PGHOST || '').trim();
  const pgUser = (process.env.PGUSER || '').trim();
  const pgDatabase = (process.env.PGDATABASE || '').trim();
  const pgPassword = process.env.PGPASSWORD || '';

  if (!connectionString && (!pgHost || !pgUser || !pgDatabase || !pgPassword)) {
    return null;
  }

  if (!pgPool) {
    const ssl =
      process.env.PG_SSL === 'false' || process.env.PGSSLMODE === 'disable'
        ? false
        : { rejectUnauthorized: false };

    pgPool = new Pool(
      connectionString
        ? {
            connectionString,
            max: 2,
            idleTimeoutMillis: 10000,
            connectionTimeoutMillis: 10000,
            ssl,
          }
        : {
            host: pgHost,
            port: Number(process.env.PGPORT || 5432),
            database: pgDatabase,
            user: pgUser,
            password: pgPassword,
            max: 2,
            idleTimeoutMillis: 10000,
            connectionTimeoutMillis: 10000,
            ssl,
          }
    );
  }
  return pgPool;
}

function sanitizeHeader(value, fallback = '') {
  return String(value ?? fallback)
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, 200);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCorsHeaders(origin) {
  const configured = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  const allowList = configured.length > 0 ? configured : DEFAULT_ALLOWED_ORIGINS;
  const isNetlifyPreview =
    typeof origin === 'string' && /^https:\/\/[a-z0-9-]+\.netlify\.app$/i.test(origin);

  let allowOrigin = allowList[0];
  if (allowList.includes('*')) {
    allowOrigin = '*';
  } else if (origin && (allowList.includes(origin) || isNetlifyPreview)) {
    allowOrigin = origin;
  }

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };
}

function extractVisitorEmail(fields) {
  const candidate =
    fields['Email / Phone'] ||
    fields.Email ||
    fields.email ||
    fields.contact ||
    '';
  const cleaned = sanitizeHeader(candidate);
  return EMAIL_REGEX.test(cleaned) ? cleaned : '';
}

function normalizeLead(fields, payloadSource) {
  const name = String(
    fields.Name || fields.name || fields.Candidate || fields.candidate || ''
  ).trim();
  const contact = String(
    fields['Email / Phone'] ||
      fields.Phone ||
      fields.phone ||
      fields.Email ||
      fields.email ||
      fields.contact ||
      ''
  ).trim();
  const explicitEmail = sanitizeHeader(fields.Email || fields.email || '');
  const email = EMAIL_REGEX.test(explicitEmail)
    ? explicitEmail
    : EMAIL_REGEX.test(contact)
    ? contact
    : '';
  const explicitPhone = String(fields.Phone || fields.phone || '').trim();
  const phone = explicitPhone
    ? explicitPhone
    : !EMAIL_REGEX.test(contact) && (contact.match(/\d/g) || []).length >= 7
    ? contact
    : '';
  const goal = String(
    fields.Goal ||
      fields.goal ||
      fields.Track ||
      fields.track ||
      fields.Message ||
      fields.message ||
      ''
  ).trim();
  const source = String(
    fields.Source || fields.source || payloadSource || 'Website'
  ).trim();

  return { name, contact, email, phone, goal, source };
}

function formatIstTimestamp() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date());
}

function buildInternalEmailHtml({ subject, fields, timestamp, visitorEmail, source }) {
  const rowsHtml = Object.entries(fields)
    .filter(([, val]) => String(val ?? '').trim() !== '')
    .map(
      ([label, val]) => `
      <tr>
        <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;width:150px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:#64748B;vertical-align:top;background:#F8FAFC;">
          ${escapeHtml(label)}
        </td>
        <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;font-size:14px;line-height:1.55;color:#0B1221;white-space:pre-line;">
          ${escapeHtml(val)}
        </td>
      </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /></head>
<body style="margin:0;padding:24px 12px;background-color:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0B1221;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;">
    <tr>
      <td style="height:4px;background:#F94D1E;font-size:0;line-height:0;">&nbsp;</td>
    </tr>
    <tr>
      <td style="background:#0B1221;padding:24px 28px;color:#FFFFFF;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#FF8A65;margin-bottom:6px;">
          New Client Lead · ${escapeHtml(source || 'Website')}
        </div>
        <h1 style="margin:0;font-size:20px;line-height:1.3;font-weight:700;color:#FFFFFF;">
          ${escapeHtml(subject)}
        </h1>
        <p style="margin:8px 0 0;font-size:12px;color:#CBD5E1;">
          Received ${escapeHtml(timestamp)} IST
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #E2E8F0;border-radius:10px;overflow:hidden;border-collapse:collapse;">
          ${rowsHtml}
        </table>
        ${
          visitorEmail
            ? `<p style="margin:18px 0 0;font-size:12px;color:#475569;">Tip: Hit <strong>Reply</strong> in your inbox to respond directly to <a href="mailto:${escapeHtml(
                visitorEmail
              )}" style="color:#F94D1E;text-decoration:none;font-weight:600;">${escapeHtml(
                visitorEmail
              )}</a>.</p>`
            : ''
        }
      </td>
    </tr>
    <tr>
      <td style="padding:16px 28px;background:#F8FAFC;border-top:1px solid #E2E8F0;font-size:11px;color:#64748B;">
        ManageMax Solutions Pvt Ltd · Patna, Bihar, India · <a href="https://managemax.in" style="color:#0B1221;text-decoration:none;font-weight:600;">managemax.in</a> · +91 9693149491
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildAutoReplyHtml({ visitorName }) {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /></head>
<body style="margin:0;padding:24px 12px;background-color:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0B1221;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;">
    <tr>
      <td style="height:4px;background:#F94D1E;font-size:0;line-height:0;">&nbsp;</td>
    </tr>
    <tr>
      <td style="background:#0B1221;padding:24px 28px;color:#FFFFFF;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#FF8A65;margin-bottom:6px;">
          ManageMax Solutions Pvt Ltd
        </div>
        <h1 style="margin:0;font-size:20px;line-height:1.3;font-weight:700;color:#FFFFFF;">
          We received your request
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px;font-size:14px;line-height:1.65;color:#334155;">
        <p style="margin:0 0 12px;">Hi ${escapeHtml(visitorName || 'there')},</p>
        <p style="margin:0 0 12px;">
          Thank you for contacting <strong>ManageMax Solutions Pvt Ltd</strong>. We have submitted your request to our team and will respond shortly from <a href="mailto:info@managemax.in" style="color:#F94D1E;text-decoration:none;font-weight:600;">info@managemax.in</a>.
        </p>
        <p style="margin:0 0 18px;">
          For urgent requirements, call or WhatsApp us at <strong>+91 9693149491</strong>.
        </p>
        <a href="https://managemax.in" style="display:inline-block;padding:10px 20px;border-radius:999px;background:#F94D1E;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;">
          Visit managemax.in
        </a>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 28px;background:#F8FAFC;border-top:1px solid #E2E8F0;font-size:11px;color:#64748B;">
        This is an automated confirmation from ManageMax Solutions Pvt Ltd. Replies go to info@managemax.in.
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function saveLeadToPostgres({ subject, lead, fields }) {
  const pool = getPgPool();
  if (!pool) return { configured: false, saved: false };

  try {
    if (!tableReady) {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS leads (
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
          assigned_to TEXT NOT NULL DEFAULT '',
          notes TEXT NOT NULL DEFAULT '',
          last_contacted_at TIMESTAMPTZ,
          raw_fields JSONB
        );
        CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
        CREATE INDEX IF NOT EXISTS idx_leads_status ON leads (status);
        CREATE INDEX IF NOT EXISTS idx_leads_source ON leads (source);
      `);
      tableReady = true;
    }

    await pool.query(
      `INSERT INTO leads (source, subject, name, contact, email, phone, goal, raw_fields)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        lead.source,
        subject,
        lead.name,
        lead.contact,
        lead.email,
        lead.phone,
        lead.goal,
        JSON.stringify(fields),
      ]
    );
    return { configured: true, saved: true };
  } catch (err) {
    console.error('PostgreSQL insert error:', err);
    return { configured: true, saved: false };
  }
}

export const handler = async (event) => {
  const origin = event.headers?.origin || event.headers?.Origin || '';
  const headers = getCorsHeaders(origin);

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ ok: false, error: 'Method not allowed' }),
    };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'Invalid JSON payload.' }),
    };
  }

  const fields =
    payload && typeof payload.fields === 'object' && payload.fields !== null
      ? payload.fields
      : {};
  const entries = Object.entries(fields).filter(
    ([, val]) => String(val ?? '').trim() !== ''
  );
  if (entries.length === 0) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'No inquiry fields provided.' }),
    };
  }

  const smtpHost = (process.env.SMTP_HOST || '').trim();
  const smtpUser = (process.env.SMTP_USER || '').trim();
  const rawPass = process.env.SMTP_PASS || '';
  const smtpPass = smtpHost.toLowerCase().includes('gmail')
    ? rawPass.replace(/\s+/g, '')
    : rawPass;

  if (!smtpHost || !smtpUser || !smtpPass) {
    console.error('Missing SMTP_HOST, SMTP_USER, or SMTP_PASS environment variable.');
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ ok: false, error: 'Mail server is not configured.' }),
    };
  }

  const subject = sanitizeHeader(
    payload.subject,
    'New Client Inquiry from Website'
  );
  const mailTo = sanitizeHeader(process.env.MAIL_TO, 'info@managemax.in');
  const fromName = sanitizeHeader(process.env.MAIL_FROM_NAME, 'ManageMax Website');
  const fromEmail = sanitizeHeader(process.env.SMTP_FROM, smtpUser);
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === 'true'
    : smtpPort === 465;

  const lead = normalizeLead(fields, payload.source);
  const visitorEmail = extractVisitorEmail(fields);
  const timestamp = formatIstTimestamp();

  const textSummary = [
    subject,
    `Source: ${lead.source}`,
    `Received: ${timestamp} IST`,
    '',
    ...entries.map(([k, v]) => `${k}: ${String(v).trim()}`),
  ].join('\n');

  const emailPromise = (async () => {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: mailTo,
      ...(visitorEmail ? { replyTo: visitorEmail } : {}),
      subject,
      text: textSummary,
      html: buildInternalEmailHtml({
        subject,
        fields,
        timestamp,
        visitorEmail,
        source: lead.source,
      }),
    });

    if (process.env.AUTO_REPLY === 'true' && visitorEmail) {
      await transporter.sendMail({
        from: `"ManageMax Solutions" <${fromEmail}>`,
        to: visitorEmail,
        replyTo: mailTo,
        subject: 'We received your request — ManageMax Solutions Pvt Ltd',
        text: `Hi ${lead.name || 'there'},\n\nThank you for contacting ManageMax Solutions Pvt Ltd. We have submitted your request to our team and will reply shortly from ${mailTo}.\n\nManageMax Solutions Pvt Ltd\nPatna, Bihar, India | +91 9693149491\nhttps://managemax.in`,
        html: buildAutoReplyHtml({ visitorName: lead.name }),
      });
    }
    return true;
  })();

  const dbPromise = saveLeadToPostgres({ subject, lead, fields });

  const [emailResult, dbResult] = await Promise.allSettled([
    emailPromise,
    dbPromise,
  ]);

  const emailSent = emailResult.status === 'fulfilled' && emailResult.value === true;
  const dbSaved =
    dbResult.status === 'fulfilled' ? Boolean(dbResult.value?.saved) : false;

  if (emailResult.status === 'rejected') {
    console.error('Nodemailer send failed:', emailResult.reason);
  }

  if (!emailSent) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        ok: false,
        emailSent,
        dbSaved,
        error: 'Failed to deliver email.',
      }),
    };
  }

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ ok: true, emailSent, dbSaved }),
  };
};
