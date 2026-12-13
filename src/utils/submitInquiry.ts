const DEFAULT_PROD_MAIL_URL = 'https://process1.netlify.app/.netlify/functions/send-mail';

/**
 * Submits form data to the local Vite middleware during development
 * or the live Netlify Function in production (`process1.netlify.app`).
 */
export async function submitToInbox(
  subject: string,
  fields: Record<string, string>
): Promise<boolean> {
  const isLocal =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  const endpoint =
    import.meta.env.VITE_MAIL_API_URL?.trim() ||
    (isLocal ? '/.netlify/functions/send-mail' : DEFAULT_PROD_MAIL_URL);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ subject, fields }),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    return res.ok && data?.ok === true;
  } catch {
    return false;
  }
}
