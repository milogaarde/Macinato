import { NextResponse } from 'next/server';
import { site } from '@/content/site';
import {
  FIELD_LABELS,
  validateContact,
  type ContactPayload,
} from '@/lib/contact';

/**
 * Contact enquiries.
 *
 * The client validates for a good experience; this re-validates because the
 * client can be bypassed. Same rules, one module, no drift.
 *
 * TODO: add RESEND_API_KEY to the environment to actually deliver mail.
 *       Until it is set, enquiries are logged server-side and the endpoint
 *       still returns 200 — see README.md § E-mail.
 */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const FIELDS = [
  'navn',
  'email',
  'type',
  'gaester',
  'dato',
  'besked',
] as const satisfies readonly (keyof ContactPayload)[];

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: 'Ugyldig anmodning.' },
      { status: 400 }
    );
  }

  if (typeof body !== 'object' || body === null) {
    return NextResponse.json(
      { message: 'Ugyldig anmodning.' },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;
  const payload = Object.fromEntries(
    FIELDS.map((field) => [
      field,
      typeof record[field] === 'string' ? (record[field] as string) : '',
    ])
  ) as ContactPayload;

  const errors = validateContact(payload, site.pages.kontakt.eventTypes);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? site.contact.email;
  const from =
    process.env.CONTACT_FROM_EMAIL ?? `web@${new URL(site.url).hostname}`;

  // ---- TODO: add RESEND_API_KEY --------------------------------------------
  // Without a key the site still works end-to-end; the enquiry is written to
  // the server log so nothing is silently dropped during development.
  if (!apiKey) {
    console.warn(
      '[kontakt] RESEND_API_KEY is not set — enquiry not emailed.',
      JSON.stringify(payload)
    );
    return NextResponse.json({ ok: true, delivered: false });
  }

  const lines = FIELDS.map(
    (field) => `${FIELD_LABELS[field]}: ${payload[field]}`
  ).join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `${site.name} <${from}>`,
        to: [to],
        reply_to: payload.email,
        subject: `Forespørgsel — ${payload.type}, ${payload.gaester} gæster, ${payload.dato}`,
        text: `${lines}\n`,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error(
        '[kontakt] Resend afviste beskeden:',
        response.status,
        detail
      );
      return NextResponse.json(
        { message: 'Beskeden kunne ikke sendes.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error('[kontakt] Uventet fejl ved afsendelse:', error);
    return NextResponse.json(
      { message: 'Beskeden kunne ikke sendes.' },
      { status: 502 }
    );
  }
}
