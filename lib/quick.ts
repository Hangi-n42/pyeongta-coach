import { A } from './coach';
import { clean as normalize, alternatives, nameMatches } from './koreanSearch';
export type Rune = typeof A[number];
const names = A.map(rune => ({
  rune,
  key: normalize(rune.n)
}));
const exact = new Set(names.map(n => n.key));
export const slots = ['왼쪽', '가운데', '오른쪽'];
export function splitNames(input: string) {
  // Spaces separate short queries. Keep recognized full names (even ones with punctuation) together.
  const words = input.trim().split(/[\s,，/|;；、／｜]+/).filter(Boolean);
  const parts: string[] = [];
  for (let i = 0; i < words.length;) {
    let end = Math.min(i + 5, words.length);
    while (end > i + 1 && !exact.has(normalize(words.slice(i, end).join('')))) end--;
    const name = words.slice(i, end).join('');
    parts.push(name === '·' ? '' : name);
    i = end;
  }
  return parts;
}
export function searchRunes(token: string, rarity = '') {
  const q = normalize(token);
  const available = names.filter(n => !rarity || n.rune.r === rarity);
  if (!token) return available.map(n => n.rune);
  if (!q) return [];
  // Prefer literal prefixes over keyboard fallbacks, then allow fragments.
  const variants = alternatives(q);
  let found = available.filter(n => nameMatches(n.key, q, true));
  if (!found.length && variants.length) found = available.filter(n => variants.some(v => nameMatches(n.key, v, true)));
  if (!found.length) found = available.filter(n => nameMatches(n.key, q));
  if (!found.length && variants.length) found = available.filter(n => variants.some(v => nameMatches(n.key, v)));
  return found.sort((a, b) => Number(b.key === q) - Number(a.key === q) || a.key.length - b.key.length).map(n => n.rune);
}
export function resolveToken(token: string, rarity = '') {
  const options = token ? searchRunes(token, rarity) : [];
  const rune = options.length === 1 || options.length > 1 && normalize(options[0].n) === normalize(token) ? options[0] : undefined;
  return {
    token,
    options,
    rune
  };
}
export const compactName = (a: Rune) => a.n.replace(/[\s,]/g, '');
export function put(parts: string[], index: number, a: Rune) {
  const next = parts.slice();
  while (next.length <= index) next.push('');
  next[index] = compactName(a);
  return next.map(x => x || '·').join(' ') + (next.length < 3 ? ' ' : '');
}
export function three(value: string, rarity = '') {
  const parts = splitNames(value);
  return {
    parts,
    cards: slots.map((_, i) => resolveToken(parts[i] || '', rarity)),
    overflow: parts.length > 3
  };
}
