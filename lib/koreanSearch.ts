// Keep the input exactly as the IME wrote it. Only search keys are folded.
const initials = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const finals = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
const clusters: Record<string, string> = {
  ㄳ: 'ㄱㅅ',
  ㄵ: 'ㄴㅈ',
  ㄶ: 'ㄴㅎ',
  ㄺ: 'ㄹㄱ',
  ㄻ: 'ㄹㅁ',
  ㄼ: 'ㄹㅂ',
  ㄽ: 'ㄹㅅ',
  ㄾ: 'ㄹㅌ',
  ㄿ: 'ㄹㅍ',
  ㅀ: 'ㄹㅎ',
  ㅄ: 'ㅂㅅ'
};
const tense: Record<string, string> = {
  ㄲ: 'ㄱㄱ',
  ㄸ: 'ㄷㄷ',
  ㅃ: 'ㅂㅂ',
  ㅆ: 'ㅅㅅ',
  ㅉ: 'ㅈㅈ'
};
// Some keyboards and pasted text use positional, compatibility or halfwidth jamo.
// In particular, NFKC maps ㅀ and ㅄ to archaic leading jamo.
const consonants = new Map<string, string>();
for (const ch of [...initials, ...finals.slice(1)]) {
  const pair = clusters[ch] ?? ch;
  consonants.set(ch, pair);
  consonants.set(ch.normalize('NFKC'), pair);
}
for (let i = 1; i < finals.length; i++) {
  consonants.set(String.fromCharCode(0x11a7 + i), clusters[finals[i]] ?? finals[i]);
}
export function clean(s: string) {
  return s.normalize('NFC').replace(/[\s.'!,:()，。！：\u200b-\u200d\ufeff-]/g, '').replace(/[\u1100-\u1112\u111a\u1121\u11a8-\u11c2ㄱ-ㅎ\uffa1-\uffbe]/g, c => consonants.get(c) ?? consonants.get(c.normalize('NFKC')) ?? c).toLowerCase();
}

// Fallback only: a keyboard can attach the next initial as a final consonant.
// For a double final, try releasing both consonants or only the second one.
export function alternatives(q: string) {
  const out = new Set<string>();
  if (/[ㄲㄸㅃㅆㅉ]/.test(q)) out.add(q.replace(/[ㄲㄸㅃㅆㅉ]/g, c => tense[c]));
  const boundary = q.search(/[가-힣](?=[ㄱ-ㅎ]*$)/);
  if (boundary >= 0) {
    const code = q.charCodeAt(boundary);
    const tail = (code - 44032) % 28;
    if (tail) {
      const final = finals[tail];
      const pair = clusters[final];
      const split = (keep: number, add: string) => q.slice(0, boundary) + String.fromCharCode(code - tail + keep) + add + q.slice(boundary + 1);
      if (q.length > 1 || pair) out.add(split(0, pair || final));
      if (pair) out.add(split(finals.indexOf(pair[0]), pair[1]));
    }
  }
  return [...out];
}
export function nameMatches(key: string, q: string, prefixOnly = false) {
  if (prefixOnly ? key.startsWith(q) : key.includes(q)) return true;
  if (!/[ㄱ-ㅎ]/.test(q)) return false;
  const last = key.length - q.length;
  outer: for (let at = 0; at <= last; at++) {
    for (let i = 0; i < q.length; i++) {
      const index = at + i;
      if (key[index] !== q[i] && initials[Math.floor((key.charCodeAt(index) - 44032) / 588)] !== q[i]) {
        if (prefixOnly) return false;
        continue outer;
      }
    }
    return true;
  }
  return false;
}
export function match(name: string, query: string) {
  if (!query) return true;
  const q = clean(query),
    key = clean(name);
  return nameMatches(key, q) || alternatives(q).some(v => nameMatches(key, v));
}
