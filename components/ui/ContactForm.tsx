'use client';

import { useRef, useState, type FormEvent } from 'react';
import MaskText from '@/components/ui/MaskText';
import { usePalette } from '@/components/JourneyStage';
import { site } from '@/content/site';
import {
  EMPTY_CONTACT,
  FIELD_LABELS,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactPayload,
} from '@/lib/contact';

/**
 * The enquiry form. Underline-only inputs — no boxes, no fills, no rounded
 * corners. The label sits on the input's own baseline and rises above it on
 * focus or once the field has a value, so the form reads as a list of
 * sentences until you touch it.
 *
 * Used twice: as the body of /kontakt, and as the closing block of the
 * homepage, where it takes an eyebrow and headline so a visitor can book
 * without navigating away. Same component, same validation, one implementation.
 */
type ContactFormProps = {
  /** Anchor id — set when the form is a section rather than a whole page. */
  id?: string;
  /** Section framing. Omitted on /kontakt, where <PageHeader> already ran. */
  eyebrow?: string;
  headline?: string;
  intro?: string;
};

export default function ContactForm({
  id,
  eyebrow,
  headline,
  intro,
}: ContactFormProps = {}) {
  const ref = useRef<HTMLElement>(null);
  usePalette(ref, '--bone', '--ink', '--clay-on-bone', 'light');

  const [values, setValues] = useState<ContactPayload>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle'
  );
  const [serverError, setServerError] = useState<string | null>(null);

  const page = site.pages.kontakt;

  const update = (field: ContactField, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    // Clear an error the moment the user starts fixing it.
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validateContact(values, page.eventTypes);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      // Move focus to the first field that needs attention.
      const first = Object.keys(found)[0];
      if (first) {
        document.getElementById(first)?.focus();
      }
      return;
    }

    setState('sending');
    setServerError(null);

    try {
      const response = await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          errors?: ContactErrors;
          message?: string;
        } | null;

        if (body?.errors) {
          setErrors(body.errors);
          setState('idle');
          return;
        }

        throw new Error(body?.message ?? 'Ukendt fejl');
      }

      setState('sent');
      setValues(EMPTY_CONTACT);
    } catch {
      setState('error');
      setServerError(
        `Beskeden kunne ikke sendes. Skriv i stedet til ${site.contact.email}.`
      );
    }
  };

  if (state === 'sent') {
    return (
      <section
        ref={ref}
        id={id}
        className="gutter pb-[var(--section-y)] pt-[var(--section-y)]"
      >
        <div className="measure border-clay/35 border-t pt-[clamp(2rem,5vw,3.5rem)]">
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-bold tracking-display">
            {page.success.headline}
          </h2>
          <p className="mt-6 text-[clamp(0.95rem,1.05vw,1.05rem)] leading-[1.55] tracking-body text-muted">
            {page.success.body}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id={id}
      className="gutter pb-[var(--section-y)]"
      style={eyebrow ? { paddingTop: 'var(--section-y)' } : undefined}
      aria-labelledby={headline ? 'booking-headline' : undefined}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}

      {headline ? (
        <MaskText
          id="booking-headline"
          className="mt-[clamp(1.5rem,3vw,2.5rem)] max-w-[14ch] text-section font-bold tracking-display"
        >
          {headline}
        </MaskText>
      ) : null}

      {intro ? (
        <p className="measure mt-[clamp(1.5rem,3vw,2.5rem)] text-[clamp(0.95rem,1.05vw,1.05rem)] leading-[1.55] tracking-body text-muted">
          {intro}
        </p>
      ) : null}

      <form
        onSubmit={onSubmit}
        noValidate
        className="measure border-clay/35 mt-[clamp(2.5rem,6vw,5rem)] border-t pt-[clamp(2rem,5vw,3.5rem)]"
      >
        <Field
          id="navn"
          value={values.navn}
          error={errors.navn}
          autoComplete="name"
          onChange={(value) => update('navn', value)}
        />

        <Field
          id="email"
          type="email"
          inputMode="email"
          value={values.email}
          error={errors.email}
          autoComplete="email"
          onChange={(value) => update('email', value)}
        />

        <SelectField
          id="type"
          value={values.type}
          error={errors.type}
          options={page.eventTypes}
          onChange={(value) => update('type', value)}
        />

        <Field
          id="gaester"
          type="number"
          inputMode="numeric"
          min={1}
          value={values.gaester}
          error={errors.gaester}
          onChange={(value) => update('gaester', value)}
        />

        <Field
          id="dato"
          type="date"
          value={values.dato}
          error={errors.dato}
          onChange={(value) => update('dato', value)}
        />

        <Field
          id="besked"
          multiline
          value={values.besked}
          error={errors.besked}
          onChange={(value) => update('besked', value)}
        />

        <div className="mt-[clamp(2.5rem,5vw,3.5rem)]">
          <button
            type="submit"
            disabled={state === 'sending'}
            className="cta-pill text-ink disabled:opacity-50"
          >
            <span>
              {state === 'sending' ? 'Sender …' : 'Send forespørgsel'}
            </span>
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>

        {/* Announced politely so a screen reader hears the failure. */}
        <p
          role="status"
          aria-live="polite"
          className="mt-6 text-[0.85rem] text-muted"
        >
          {serverError}
        </p>
      </form>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

type FieldProps = {
  id: ContactField;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  inputMode?: 'text' | 'email' | 'numeric';
  autoComplete?: string;
  multiline?: boolean;
  min?: number;
};

function Field({
  id,
  value,
  error,
  onChange,
  type = 'text',
  inputMode,
  autoComplete,
  multiline = false,
  min,
}: FieldProps) {
  const [focused, setFocused] = useState(false);
  // `date` inputs always render their own placeholder text, so the label has
  // to move out of the way immediately rather than waiting for a value.
  const lifted = focused || value.length > 0 || type === 'date';

  const shared = {
    id,
    name: id,
    value,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-fejl` : undefined,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    className:
      'peer w-full bg-transparent pb-3 pt-7 text-[clamp(1rem,1.4vw,1.15rem)] tracking-body',
  };

  return (
    <div className="border-clay/35 relative border-b pt-2 focus-within:border-ink">
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 origin-left text-muted transition-all duration-[450ms] ease-heavy"
        style={{
          top: lifted ? '0.25rem' : '2rem',
          fontSize: lifted ? '0.7rem' : '1rem',
          letterSpacing: lifted ? '0.22em' : '-0.01em',
          textTransform: lifted ? 'uppercase' : 'none',
        }}
      >
        {FIELD_LABELS[id]}
      </label>

      {multiline ? (
        <textarea
          {...shared}
          rows={4}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          {...shared}
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete}
          min={min}
          onChange={(event) => onChange(event.target.value)}
        />
      )}

      <ErrorText id={id} error={error} />
    </div>
  );
}

function SelectField({
  id,
  value,
  error,
  options,
  onChange,
}: {
  id: ContactField;
  value: string;
  error?: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="border-clay/35 relative border-b pt-2 focus-within:border-ink">
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-1 text-eyebrow uppercase tracking-eyebrow text-muted"
      >
        {FIELD_LABELS[id]}
      </label>

      <select
        id={id}
        name={id}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-fejl` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="w-full appearance-none bg-transparent pb-3 pt-7 text-[clamp(1rem,1.4vw,1.15rem)] tracking-body"
      >
        <option value="">Vælg …</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-0 text-muted"
      >
        ↓
      </span>

      <ErrorText id={id} error={error} />
    </div>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  return (
    <p
      id={`${id}-fejl`}
      role={error ? 'alert' : undefined}
      className="h-6 pt-1 text-[0.78rem] tracking-body text-muted"
    >
      {error}
    </p>
  );
}
