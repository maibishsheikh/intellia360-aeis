/**
 * Prepares written P3 English text and punctuation labels for clear child-friendly speech synthesis.
 */
export function toSpokenText(text) {
  if (typeof text !== 'string') return '';
  return text
    .replace(/\bModule\s+F\b[:,]?\s*/gi, '')
    .replace(/_{2,}/g, ' blank ')
    .replace(/\[Blank\s*\d+\]/gi, ' blank ')
    .replace(/\bWH\b/g, 'W H')
    .replace(/\bMCQ\b/g, 'multiple choice')
    .replace(/\bP3\b/g, 'Primary 3')
    .replace(/a\.m\./gi, 'A M')
    .replace(/p\.m\./gi, 'P M')
    .replace(/(\s|^)\?(\s|$)/g, '$1question mark$2')
    .replace(/(\s|^)!(\s|$)/g, '$1exclamation mark$2')
    .replace(/"([^"]*)"/g, '$1')
    .replace(/&/g, ' and ')
    .replace(/\s+/g, ' ')
    .trim();
}
