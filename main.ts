import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

// Manacher's algorithm: linear time per line, exact byte-wise comparison.
function longestPalindromeLength(s: string): number {
  const n = s.length;
  if (n < 2) return n;
  let best = 1;
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) { l = i - k; r = i + k; }
    const len = 2 * d1[i] - 1;
    if (len > best) best = len;
  }
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k--;
    if (i + k > r) { l = i - k - 1; r = i + k; }
    const len = 2 * d2[i];
    if (len > best) best = len;
  }
  return best;
}

const inputFile = readdirSync('/input').find((f) => f.endsWith('.in'));
if (!inputFile) throw new Error('no .in file in /input');
const text = readFileSync(`/input/${inputFile}`, 'utf8');
const lines = text.split('\n');
if (lines.length && lines[lines.length - 1] === '') lines.pop();
const answers = lines.map((line) => String(longestPalindromeLength(line)));
mkdirSync('/output', { recursive: true });
writeFileSync(`/output/${inputFile.replace(/\.in$/, '.out')}`, answers.join('\n') + '\n');
