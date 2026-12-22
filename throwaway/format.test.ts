import { initials, shorten, wrap } from './format';

const cases: [string, unknown, unknown][] = [
  ['wrap goes round below the minimum', wrap(-1, 0, 10), 9],
  ['wrap copes with an empty range', wrap(5, 3, 3), 3],
  ['shorten keeps short text', shorten('Hello', 10), 'Hello'],
  ['initials skips extra spaces', initials('Ada  Love'), 'AL'],
];

for (const [name, got, want] of cases) {
  if (got !== want) throw new Error(`${name}: got ${got}, want ${want}`);
}
