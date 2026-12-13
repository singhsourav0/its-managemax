import { lookup, Resolver } from 'dns/promises';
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

async function resolveHostFast(hostname) {
  try {
    const osLookup = lookup(hostname, { family: 4 }).then((r) => r.address);
    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('DNS lookup timeout')), 1500)
    );
    return await Promise.race([osLookup, timeout]);
  } catch {
    try {
      const resolver = new Resolver();
      resolver.setServers(['1.1.1.1', '8.8.8.8']);
      const addresses = await resolver.resolve4(hostname);
      if (addresses[0]) return addresses[0];
    } catch {
      // Fall back to original hostname
    }
    return hostname;
  }
}

async function getPgPool() {
  const connectionString = (process.env.DATABASE_URL || '').trim();
  const pgHost = (process.env.PGHOST || '').trim();
  const pgUser = (process.env.PGUSER || '').trim();
  const pgDatabase = (process.env.PGDATABASE || '').trim();
  const pgPassword = process.env.PGPASSWORD || '';

  if (!connectionString && (!pgHost || !pgUser || !pgDatabase || !pgPassword)) {
    return null;
  }

  if (!pgPool) {
    const sslDisabled =
      process.env.PG_SSL === 'false' || process.env.PGSSLMODE === 'disable';

    let targetHostname = pgHost;
    let resolvedConnectionString = connectionString;

    if (connectionString) {
      try {
        const parsed = new URL(connectionString);
        targetHostname = parsed.hostname;
        const resolvedIp = await resolveHostFast(targetHostname);
        if (resolvedIp !== targetHostname) {
          parsed.hostname = resolvedIp;
          resolvedConnectionString = parsed.toString();
        }
      } catch {
        // Keep connectionString as-is if URL parsing fails
      }
    }

    const resolvedHost = connectionString ? undefined : await resolveHostFast(pgHost);
    const ssl = sslDisabled
      ? false
      : { rejectUnauthorized: false, servername: targetHostname || undefined };

    pgPool = new Pool(
      connectionString
        ? {
            connectionString: resolvedConnectionString,
            max: 2,
            idleTimeoutMillis: 10000,
            connectionTimeoutMillis: 10000,
            ssl,
          }
        : {
            host: resolvedHost,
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

    pgPool.on('error', () => {
      pgPool = null;
    });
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
  const candidates = [
    fields.Email,
    fields.email,
    fields['Email / Phone'],
    fields.contact,
  ];
  for (const candidate of candidates) {
    const cleaned = sanitizeHeader(candidate);
    if (EMAIL_REGEX.test(cleaned)) return cleaned;
  }
  return '';
}

function normalizeLead(fields, payloadSource) {
  const name = String(
    fields.Name || fields.name || fields.Candidate || fields.candidate || ''
  ).trim();
  const explicitEmail = sanitizeHeader(fields.Email || fields.email || '');
  const explicitPhone = String(fields.Phone || fields.phone || '').trim();
  const combinedFallback = String(fields['Email / Phone'] || fields.contact || '').trim();

  const email = EMAIL_REGEX.test(explicitEmail)
    ? explicitEmail
    : EMAIL_REGEX.test(combinedFallback)
    ? combinedFallback
    : '';
  const phone = explicitPhone
    ? explicitPhone
    : !EMAIL_REGEX.test(combinedFallback) && (combinedFallback.match(/\d/g) || []).length >= 7
    ? combinedFallback
    : '';
  const contact =
    [phone, email].filter(Boolean).join(' · ') || combinedFallback;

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

function formatTelHref(phone) {
  const cleaned = String(phone || '').replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

function buildInternalEmailHtml({ subject, lead, timestamp, fields }) {
  const clientName = lead.name || 'Website Visitor';
  const telHref = formatTelHref(lead.phone);
  const mailHref = lead.email ? `mailto:${lead.email}` : '';

  const extraEntries = Object.entries(fields).filter(([key, val]) => {
    const k = key.toLowerCase();
    return (
      String(val ?? '').trim() !== '' &&
      !['name', 'candidate', 'phone', 'email', 'email / phone', 'contact', 'goal', 'track', 'message', 'source'].includes(k)
    );
  });

  const extraRowsHtml = extraEntries
    .map(
      ([k, v]) => `
        <tr>
          <td style="padding:10px 0;border-top:1px solid #E2E8F0;font-size:12px;font-weight:600;color:#64748B;width:130px;vertical-align:top;">
            ${escapeHtml(k)}
          </td>
          <td style="padding:10px 0;border-top:1px solid #E2E8F0;font-size:14px;color:#0B1221;">
            ${escapeHtml(v)}
          </td>
        </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:28px 12px;background-color:#F3F5F8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0B1221;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;">
    <!-- Top Brand Header -->
    <tr>
      <td style="padding:0 4px 14px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td style="vertical-align:middle;">
              <span style="display:inline-block;vertical-align:middle;font-size:18px;font-weight:800;letter-spacing:-0.03em;color:#0B1221;">
                manage<span style="color:#F94D1E;">max</span>
              </span>
            </td>
            <td align="right" style="vertical-align:middle;">
              <span style="display:inline-block;padding:4px 10px;border-radius:999px;background:#FFF4F0;border:1px solid #FED7CA;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#F94D1E;">
                New Client Lead
              </span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Main White Card -->
    <tr>
      <td style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;overflow:hidden;">
        <!-- Subtle top accent -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,#0B1221 0%,#F94D1E 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Lead Title & Timestamp -->
          <tr>
            <td style="padding:28px 28px 20px;border-bottom:1px solid #F1F5F9;">
              <div style="font-size:12px;font-weight:600;color:#64748B;margin-bottom:6px;">
                ${escapeHtml(lead.source || 'Website')} &bull; ${escapeHtml(timestamp)} IST
              </div>
              <h1 style="margin:0;font-size:24px;line-height:1.25;font-weight:700;letter-spacing:-0.02em;color:#0B1221;">
                ${escapeHtml(clientName)}
              </h1>
              <p style="margin:6px 0 0;font-size:14px;color:#475569;">
                Submitted an inquiry through your website contact form.
              </p>

              <!-- Quick Action Buttons -->
              ${
                telHref || mailHref
                  ? `<table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:18px;">
                      <tr>
                        ${
                          telHref
                            ? `<td style="padding-right:10px;">
                                <a href="${escapeHtml(telHref)}" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#F94D1E;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;">
                                  Call ${escapeHtml(lead.phone)}
                                </a>
                              </td>`
                            : ''
                        }
                        ${
                          mailHref
                            ? `<td>
                                <a href="${escapeHtml(mailHref)}" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#0B1221;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;">
                                  Reply by Email
                                </a>
                              </td>`
                            : ''
                        }
                      </tr>
                    </table>`
                  : ''
              }
            </td>
          </tr>

          <!-- Client Goal Highlight -->
          ${
            lead.goal
              ? `<tr>
                  <td style="padding:22px 28px 6px;">
                    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64748B;margin-bottom:8px;">
                      Requirement / Goal
                    </div>
                    <div style="padding:14px 16px;background:#FFF8F5;border-left:3px solid #F94D1E;border-radius:0 10px 10px 0;font-size:15px;line-height:1.55;color:#0B1221;font-weight:500;white-space:pre-line;">
                      ${escapeHtml(lead.goal)}
                    </div>
                  </td>
                </tr>`
              : ''
          }

          <!-- Structured Contact Details -->
          <tr>
            <td style="padding:18px 28px 26px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:4px 16px;">
                <tr>
                  <td style="padding:11px 0;font-size:12px;font-weight:600;color:#64748B;width:130px;vertical-align:top;">
                    Client Name
                  </td>
                  <td style="padding:11px 0;font-size:14px;font-weight:600;color:#0B1221;">
                    ${escapeHtml(clientName)}
                  </td>
                </tr>
                ${
                  lead.phone
                    ? `<tr>
                        <td style="padding:11px 0;border-top:1px solid #E2E8F0;font-size:12px;font-weight:600;color:#64748B;width:130px;vertical-align:top;">
                          Phone Number
                        </td>
                        <td style="padding:11px 0;border-top:1px solid #E2E8F0;font-size:14px;font-weight:600;color:#0B1221;">
                          <a href="${escapeHtml(telHref)}" style="color:#0B1221;text-decoration:none;">${escapeHtml(lead.phone)}</a>
                        </td>
                      </tr>`
                    : ''
                }
                ${
                  lead.email
                    ? `<tr>
                        <td style="padding:11px 0;border-top:1px solid #E2E8F0;font-size:12px;font-weight:600;color:#64748B;width:130px;vertical-align:top;">
                          Email Address
                        </td>
                        <td style="padding:11px 0;border-top:1px solid #E2E8F0;font-size:14px;color:#0B1221;">
                          <a href="${escapeHtml(mailHref)}" style="color:#F94D1E;font-weight:600;text-decoration:none;">${escapeHtml(lead.email)}</a>
                        </td>
                      </tr>`
                    : ''
                }
                <tr>
                  <td style="padding:11px 0;border-top:1px solid #E2E8F0;font-size:12px;font-weight:600;color:#64748B;width:130px;vertical-align:top;">
                    Lead Source
                  </td>
                  <td style="padding:11px 0;border-top:1px solid #E2E8F0;font-size:13px;color:#334155;">
                    ${escapeHtml(lead.source || 'Website')}
                  </td>
                </tr>
                ${extraRowsHtml}
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Subtle Footer -->
    <tr>
      <td align="center" style="padding:16px 8px 0;font-size:11px;line-height:1.5;color:#64748B;">
        ManageMax Solutions Pvt Ltd &bull; Patna, Bihar, India &bull;
        <a href="https://managemax.in" style="color:#0B1221;text-decoration:none;font-weight:600;">managemax.in</a>
        &bull; +91 9693149491
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildAutoReplyHtml({ lead }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
</head>
<body style="margin:0;padding:28px 12px;background-color:#F3F5F8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0B1221;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;">
    <tr>
      <td style="padding:0 4px 14px;">
        <span style="font-size:18px;font-weight:800;letter-spacing:-0.03em;color:#0B1221;">
          manage<span style="color:#F94D1E;">max</span>
        </span>
      </td>
    </tr>
    <tr>
      <td style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;overflow:hidden;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,#0B1221 0%,#F94D1E 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;font-weight:700;color:#0B1221;">
                We received your request, ${escapeHtml(lead.name || 'there')}
              </h1>
              <p style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#334155;">
                Thank you for contacting <strong>ManageMax Solutions Pvt Ltd</strong>. Our solutions team at Patna HQ has received your note and will reach out to you shortly from <a href="mailto:info@managemax.in" style="color:#F94D1E;font-weight:600;text-decoration:none;">info@managemax.in</a>.
              </p>
              ${
                lead.goal
                  ? `<div style="margin:18px 0;padding:12px 16px;background:#F8FAFC;border-left:3px solid #F94D1E;border-radius:0 8px 8px 0;font-size:13px;line-height:1.55;color:#334155;">
                      <strong style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:#64748B;margin-bottom:4px;">Your Requirement</strong>
                      ${escapeHtml(lead.goal)}
                    </div>`
                  : ''
              }
              <p style="margin:0 0 20px;font-size:13px;line-height:1.6;color:#475569;">
                Need immediate assistance? Call or WhatsApp us on <strong>+91 9693149491</strong>.
              </p>
              <a href="https://managemax.in" style="display:inline-block;padding:11px 22px;border-radius:999px;background:#0B1221;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;">
                Visit managemax.in
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td align="center" style="padding:16px 8px 0;font-size:11px;color:#64748B;">
        ManageMax Solutions Pvt Ltd &bull; Patna, Bihar, India &bull; Replies go to info@managemax.in
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function saveLeadToPostgres({ subject, lead, fields }) {
  const pool = await getPgPool();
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
    pgPool = null;
    pool.end().catch(() => {});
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
        lead,
        timestamp,
        fields,
      }),
    });

    if (process.env.AUTO_REPLY === 'true' && visitorEmail) {
      await transporter.sendMail({
        from: `"ManageMax Solutions" <${fromEmail}>`,
        to: visitorEmail,
        replyTo: mailTo,
        subject: 'We received your request — ManageMax Solutions Pvt Ltd',
        text: `Hi ${lead.name || 'there'},\n\nThank you for contacting ManageMax Solutions Pvt Ltd. We have received your request and will reply shortly from ${mailTo}.\n\nManageMax Solutions Pvt Ltd\nPatna, Bihar, India | +91 9693149491\nhttps://managemax.in`,
        html: buildAutoReplyHtml({ lead }),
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
