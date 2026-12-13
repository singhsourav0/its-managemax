/**
 * Sends contact and talent waitlist forms to the ManageMax Netlify Function (Nodemailer SMTP)
 * using the `noreply` mailbox into `info@managemax.in`.
 *
 * Uses `VITE_MAIL_API_URL` when set (e.g. if the frontend stays on GitHub Pages while the function runs on Netlify),
 * or `/.netlify/functions/send-mail` directly when hosted on Netlify.
 * Falls back cleanly to FormSubmit only if the Netlify Function endpoint returns 404/405.
 */
export async function submitToInbox(
  subject: string,
  fields: Record<string, string>
): Promise<boolean> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);
  const customEndpoint = import.meta.env.VITE_MAIL_API_URL?.trim();
  const endpoint = customEndpoint || '/.netlify/functions/send-mail';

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
    if (res.ok && data?.ok === true) {
      return true;
    }

    // If the site is served from a static-only host without Netlify Functions (404/405),
    // or Vite returned non-JSON HTML during dev without middleware, fall back cleanly.
    if (!customEndpoint && (res.status === 404 || res.status === 405 || (res.ok && !data))) {
      const fallback = await fetch('https://formsubmit.co/ajax/info@managemax.in', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          ...fields,
        }),
      });
      return fallback.ok;
    }

    return false;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeout);
  }
}
