import type { Contact } from "./types.ts";

const PATTERN = /^\s*TODO:/;

/** A placeholder is text still to be filled in: it starts (after any spaces) with uppercase `TODO:`. */
export function isPlaceholder(text: string): boolean {
  return PATTERN.test(text);
}

/** A contact's link, or `null` if the value is still a placeholder. */
export function contactHref(contact: Contact): string | null {
  return isPlaceholder(contact.value) ? null : `${contact.prefix}${contact.value}`;
}

/** A project's public link, or `null` if it's a placeholder or not a valid `https:` URL. */
export function publicHref(url: string): string | null {
  if (isPlaceholder(url)) return null;
  try {
    return new URL(url).protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}
