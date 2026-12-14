import { generateRandomSfx } from './generate-random-sfx.js';
import { slugify } from './slugify.js';

export function createSlugFromText(text: string) {
  const slug = slugify(text);
  return `${slug}-${generateRandomSfx()}`;
}
