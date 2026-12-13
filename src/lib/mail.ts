import { emailEndpoint } from '../config'

export interface EmailDraft {
  subject: string
  body: string
  replyTo?: string
}

/**
 * Verstuur de e-mail via de server (SMTP2GO). Geeft true terug bij succes.
 * Bij false toont de terminal een foutmelding; er is bewust geen
 * mailto-terugval, zodat het ontvangstadres niet in de bundle staat.
 */
export async function sendEmail(draft: EmailDraft, lang: string): Promise<boolean> {
  try {
    const res = await fetch(emailEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...draft, lang }),
    })
    return res.ok
  } catch {
    return false
  }
}
