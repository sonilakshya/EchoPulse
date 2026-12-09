/**
 * Honeypot field shared by the lead forms (client) and the API routes
 * (server, lib/apiGuard.ts). The form renders a hidden, off-screen input with
 * this name; people never see or fill it, form-filling spam bots usually do.
 * A request that arrives with it filled gets a normal-looking success reply
 * and is dropped, so the bot learns nothing.
 *
 * The name must never match a real form field, and must not look like
 * anything browser autofill recognises (company, url, website, name, email,
 * phone, address, fax...): Chrome ignores autocomplete="off" for fields it
 * thinks it knows, and an autofilled honeypot would silently drop a real lead.
 */
export const HONEYPOT_FIELD = 'ep_check';

/** Value of the honeypot input in a submitted form ('' when empty or absent). */
export function readHoneypot(form: HTMLFormElement | null | undefined): string {
  if (!form) return '';
  const el = form.elements.namedItem(HONEYPOT_FIELD);
  return el instanceof HTMLInputElement ? el.value : '';
}

/** Inline style that hides the honeypot from people and layout, but not from DOM-scraping bots. */
export const HONEYPOT_STYLE = {
  position: 'absolute',
  width: 1,
  height: 1,
  minWidth: 0,
  minHeight: 0,
  pointerEvents: 'none',
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
  opacity: 0,
} as const;
