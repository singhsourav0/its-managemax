/**
 * Sends contact and talent waitlist forms strictly to the ManageMax Netlify Function
 * (`/.netlify/functions/send-mail`, or `VITE_MAIL_API_URL` if hosted separately),
 * which delivers the ManageMax HTML email template via Nodemailer SMTP to info@managemax.in
 * and stores the lead in Neon PostgreSQL.
 */
export async function submitToInbox(
  subject: string,
  fields: Record<string, string>
): Promise<boolean> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);
  const endpoint = import.meta.env.VITE_MAIL_API_URL?.trim() || '/.netlify/functions/send-mail';

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({ subject, fields }),
    });

    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    return res.ok && data?.ok === true;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeout);
  }
}
