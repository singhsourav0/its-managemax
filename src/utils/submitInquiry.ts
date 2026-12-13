/**
 * Submits form data to the backend mail + PostgreSQL function.
 */
export async function submitToInbox(
  subject: string,
  fields: Record<string, string>
): Promise<boolean> {
  const endpoint = import.meta.env.VITE_MAIL_API_URL?.trim() || '/.netlify/functions/send-mail';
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
