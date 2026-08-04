/**
 * Shared contact-form contract.
 *
 * Both the client form and the route handler validate against these rules, so
 * the browser and the server can never disagree about what a valid enquiry is.
 * Error copy is Danish and lives here rather than in the component.
 */

export type ContactField =
  'navn' | 'email' | 'type' | 'gaester' | 'dato' | 'besked';

export type ContactPayload = Record<ContactField, string>;

export type ContactErrors = Partial<Record<ContactField, string>>;

export const EMPTY_CONTACT: ContactPayload = {
  navn: '',
  email: '',
  type: '',
  gaester: '',
  dato: '',
  besked: '',
};

/** Deliberately permissive — the goal is to catch typos, not to police RFC 5322. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(
  payload: ContactPayload,
  eventTypes: readonly string[]
): ContactErrors {
  const errors: ContactErrors = {};

  if (payload.navn.trim().length < 2) {
    errors.navn = 'Skriv venligst dit navn.';
  }

  if (!EMAIL.test(payload.email.trim())) {
    errors.email = 'Tjek lige e-mailadressen.';
  }

  if (!eventTypes.includes(payload.type)) {
    errors.type = 'Vælg en type arrangement.';
  }

  const guests = Number(payload.gaester);
  if (!payload.gaester.trim()) {
    errors.gaester = 'Hvor mange bliver I cirka?';
  } else if (!Number.isFinite(guests) || guests < 1) {
    errors.gaester = 'Angiv et antal på mindst 1.';
  } else if (guests > 5000) {
    errors.gaester = 'Ring til os — så tager vi den over telefonen.';
  }

  if (!payload.dato.trim()) {
    errors.dato = 'Vælg en dato.';
  } else {
    const date = new Date(payload.dato);
    if (Number.isNaN(date.getTime())) {
      errors.dato = 'Datoen kunne ikke læses.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (date < today) {
        errors.dato = 'Datoen ligger i fortiden.';
      }
    }
  }

  if (payload.besked.trim().length < 10) {
    errors.besked = 'Skriv et par linjer om arrangementet.';
  } else if (payload.besked.length > 4000) {
    errors.besked = 'Beskeden er for lang.';
  }

  return errors;
}

export const FIELD_LABELS: Record<ContactField, string> = {
  navn: 'Navn',
  email: 'E-mail',
  type: 'Type arrangement',
  gaester: 'Antal gæster',
  dato: 'Dato',
  besked: 'Besked',
};
