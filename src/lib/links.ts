/**
 * Attributes for a link that opens in a new tab, so the portfolio stays open.
 * `noopener` keeps the new page from reaching back into this one; `noreferrer`
 * also leaves out the Referer header.
 */
export const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * Web pages open in a new tab; mailto: and tel: hand off to an app instead, so
 * they stay as they are.
 */
export function opensInNewTab(href: string): boolean {
  return /^https?:\/\//.test(href);
}
