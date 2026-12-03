/**
 * IsiIndeevaree (`src/app/fonts/isiindee.ttf`) is a legacy non-Unicode Sinhala font.
 * Verified exact character sequence for "ආදරේට මතකයක්":
 *   R (අ) + \u00A3 (ා) + n (ද) + \u00BB (ෙ) + M (ර්) + f (ට)
 *   + space +
 *   v (ම) + l (ත) + Y (ක) + x (ය) + Y (ක) + \u0160 (්)
 */
export const ADARETA_MATHAKAYAK_ISI = "R\u00A3n\u00BBMf vlYxY\u0160";

/**
 * Uses the IsiIndeevaree stylized Sinhala title when the configured concert title
 * is "Adareta Mathakayak" (English or Sinhala Unicode), while keeping SEO & screen
 * readers clean via sr-only / aria-label.
 */
export function isDefaultConcertTitle(title: string): boolean {
  const normalized = title.trim().toLowerCase();
  return (
    normalized === "adareta mathakayak" ||
    normalized === "ආදරේට මතකයක්"
  );
}
