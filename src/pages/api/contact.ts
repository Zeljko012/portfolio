import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { site } from '../../site';

export const prerender = false;

// Jednostavno ograničenje: najviše 3 poruke po IP adresi u 10 minuta.
// (U memoriji jedne serverless instance; dovoljno protiv običnog spama.)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return json(400, { ok: false, error: 'bad_request' });
  }

  // Honeypot: botovi popune skriveno polje. Pretvaramo se da je uspelo.
  if (String(fd.get('company') ?? '').trim()) return json(200, { ok: true });

  const name = String(fd.get('name') ?? '').trim().slice(0, 120);
  const reach = String(fd.get('reach') ?? '').trim().slice(0, 160);
  const message = String(fd.get('message') ?? '').trim().slice(0, 4000);
  const lang = fd.get('lang') === 'en' ? 'en' : 'sr';
  if (!name || !reach || !message) return json(400, { ok: false, error: 'fields' });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || clientAddress || 'unknown';
  if (limited(ip)) return json(429, { ok: false, error: 'rate' });

  const key = import.meta.env.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
  if (!key) {
    console.error('RESEND_API_KEY nije podešen');
    return json(500, { ok: false, error: 'config' });
  }

  // Dok ne potvrdiš svoj domen u Resend-u, šalje se sa onboarding@resend.dev.
  const from = import.meta.env.RESEND_FROM ?? process.env.RESEND_FROM ?? 'Portfolio <onboarding@resend.dev>';
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reach);

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from,
      to: site.email,
      subject: `Nova poruka sa portfolija: ${name}`,
      ...(isEmail ? { replyTo: reach } : {}),
      text: `Ime: ${name}\nKontakt: ${reach}\nJezik: ${lang}\n\n${message}`,
      html: `<p><strong>Ime:</strong> ${esc(name)}<br><strong>Kontakt:</strong> ${esc(reach)}<br><strong>Jezik:</strong> ${lang}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    });
    if (error) {
      console.error('Resend greška', error);
      return json(502, { ok: false, error: 'send' });
    }
  } catch (e) {
    console.error('Resend izuzetak', e);
    return json(502, { ok: false, error: 'send' });
  }

  return json(200, { ok: true });
};
