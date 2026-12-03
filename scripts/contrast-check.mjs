/**
 * WCAG 2.2 contrast check for every colour pairing the design system uses.
 * Reads the tokens straight from src/styles/global.css so it can't drift.
 *   npm run check:contrast
 */
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const tokens = Object.fromEntries([...css.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
tokens.white = '#ffffff';

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

// [foreground, background, minimum ratio, role]
const pairs = [
  ['ink', 'paper', 4.5, 'Body & headings'],
  ['ink', 'surface', 4.5, 'Text on form panel / table'],
  ['ink', 'paper-sunken', 4.5, 'Text on sunken band'],
  ['ink-2', 'paper', 4.5, 'Secondary text, ledes'],
  ['ink-2', 'surface', 4.5, 'Secondary text on surface'],
  ['ink-2', 'paper-sunken', 4.5, 'Secondary text on sunken band'],
  ['ink-3', 'paper', 4.5, 'Meta, captions'],
  ['ink-3', 'surface', 4.5, 'Meta on surface'],
  ['ink-3', 'paper-sunken', 4.5, 'Meta on sunken band / table header'],
  ['pine-700', 'paper', 4.5, 'Links on paper'],
  ['pine-700', 'surface', 4.5, 'Links on surface'],
  ['pine-700', 'paper-sunken', 4.5, 'Links on sunken band'],
  ['pine-700', 'pine-50', 4.5, 'Links in tinted note'],
  ['ink', 'pine-50', 4.5, 'Text in tinted note'],
  ['white', 'pine-700', 4.5, 'Primary button label'],
  ['white', 'pine-800', 4.5, 'Primary button hover'],
  ['marigold-700', 'paper', 4.5, 'Accent text on paper'],
  ['marigold-700', 'surface', 4.5, 'Accent text on surface'],
  ['marigold-700', 'marigold-100', 4.5, 'Accent text on highlight'],
  ['ink', 'marigold-500', 4.5, 'Ink on marigold fill'],
  ['ink', 'marigold-100', 4.5, 'Ink on highlight'],
  ['on-dark', 'pine-950', 4.5, 'Footer text'],
  ['on-dark-2', 'pine-950', 4.5, 'Footer secondary text'],
  ['pine-950', 'on-dark', 4.5, 'Footer primary button label'],
  ['on-dark', 'pine-800', 4.5, 'Footer secondary button hover'],
  ['success', 'surface', 4.5, 'Form success message'],
  ['danger', 'surface', 4.5, 'Form error message'],
  ['danger', 'paper', 4.5, 'Form error on paper'],
  // Non-text (WCAG 1.4.11): 3:1
  ['line-input', 'surface', 3, 'Input border on surface'],
  ['line-input', 'paper', 3, 'Input border on paper'],
  ['pine-700', 'paper', 3, 'Focus ring on paper'],
  ['pine-700', 'surface', 3, 'Focus ring on surface'],
  ['marigold-500', 'pine-950', 3, 'Focus ring on footer'],
  ['marigold-500', 'paper', 1, 'Rating stars on paper (decorative; rating is also in text)'],
];

let failed = 0;
console.log('Token pair'.padEnd(34), 'Ratio'.padStart(7), ' Need', '  Role');
for (const [fg, bg, min, role] of pairs) {
  if (!tokens[fg] || !tokens[bg]) { console.log(`✗ missing token ${fg} or ${bg}`); failed++; continue; }
  const r = ratio(tokens[fg], tokens[bg]);
  const ok = r >= min;
  if (!ok) failed++;
  console.log(`${ok ? '✓' : '✗'} ${`${fg} on ${bg}`.padEnd(32)} ${r.toFixed(2).padStart(6)}:1  ${String(min).padEnd(4)} ${role}`);
}
console.log(failed ? `\n${failed} pair(s) below WCAG AA` : '\n✓ All pairs meet WCAG 2.2 AA');
process.exit(failed ? 1 : 0);
