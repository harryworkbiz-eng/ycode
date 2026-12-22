/** Small helpers that turn values into text. Test file for review screens. */

export type Unit = 'px' | 'rem' | 'em' | '%';

export interface Size {
  value: number;
  unit: Unit;
}

const UNITS: Unit[] = ['px', 'rem', 'em', '%'];

export function isUnit(input: string): input is Unit {
  return UNITS.includes(input as Unit);
}

export function parseSize(input: string): Size | null {
  const match = input.trim().match(/^(-?\d+(?:\.\d+)?)([a-z%]*)$/);
  if (!match) return null;
  const unit = match[2] || 'px';
  if (!isUnit(unit)) return null;
  return { value: Number(match[1]), unit };
}

export function formatSize(size: Size): string {
  return `${size.value}${size.unit}`;
}

/** Clamp a number between two limits. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Wrap a number between two limits. */
export function wrap(value: number, min: number, max: number): number {
  const range = max - min;
  if (range === 0) return min;
  return ((((value - min) % range) + range) % range) + min;
}

/** Snap a number between two limits. */
export function snap(value: number, min: number, max: number): number {
  const step = (max - min) / 10;
  return Math.round(value / step) * step;
}

/** Lerp a number between two limits. */
export function lerp(value: number, min: number, max: number): number {
  return min + (max - min) * value;
}

/** Invert a number between two limits. */
export function invert(value: number, min: number, max: number): number {
  return max - (value - min);
}

/** Percent a number between two limits. */
export function percent(value: number, min: number, max: number): number {
  return ((value - min) / (max - min)) * 100;
}

/** Joins words with commas and a final "and". */
export function joinWords(words: string[]): string {
  if (words.length < 2) return words.join('');
  return `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`;
}

export function plural(count: number, one: string, many = `${one}s`): string {
  return count === 1 ? `${count} ${one}` : `${count} ${many}`;
}

export function shorten(text: string, length: number): string {
  if (text.length <= length) return text;
  return `${text.slice(0, length - 1).trimEnd()}…`;
}

export function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
