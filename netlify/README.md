# ManageMax Lead Delivery: Netlify Functions + Nodemailer + PostgreSQL

Every inquiry from `managemax.in` (Name, Email / Phone, Goal, Source) is:
1. Emailed via **Nodemailer SMTP** to **`info@managemax.in`**.
2. Automatically stored in your **PostgreSQL `leads` table** (when `DATABASE_URL` is configured), ready for your internal employee calling & direct-email CRM dashboard.

## Netlify Environment Variables

Set these privately in **Netlify Dashboard → Site configuration → Environment variables**:

| Key | Example Value | Notes |
|---|---|---|
| `SMTP_HOST` | `smtp.gmail.com` | Or `smtp.zoho.in`, `smtp.hostinger.com`, etc. |
| `SMTP_PORT` | `465` | `465` (SSL) or `587` (STARTTLS) |
| `SMTP_SECURE` | `true` | `true` for port `465`, `false` for `587` |
| `SMTP_USER` | `your-sender@gmail.com` | Sender SMTP login email |
| `SMTP_PASS` | *(16-char Gmail App Password)* | Keep private in Netlify UI; never commit |
| `MAIL_TO` | `info@managemax.in` | Recipient inbox for website leads |
| `MAIL_FROM_NAME` | `ManageMax Website` | Display name shown in inbox |
| `AUTO_REPLY` | `true` | Sends confirmation if visitor gave an email |
| `ALLOWED_ORIGINS` | `https://managemax.in,https://www.managemax.in` | Allowed frontend origins |
| `DATABASE_URL` | `postgresql://user:pass@host/db?sslmode=require` | Optional Postgres URI (auto-creates `leads` table) |
| `PGHOST`, `PGDATABASE`, `PGUSER`, `PGPASSWORD`, `PGSSLMODE` | *(Neon individual vars)* | Alternative to `DATABASE_URL` — paste directly from Neon |

## PostgreSQL `leads` Table Schema (Auto-Created)

When `DATABASE_URL` is set, the function automatically initializes:

```sql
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
```
