import { en } from './en.js';
import { bn } from './bn.js';

export const translations = { en, bn };

export function getTranslation(lang, path) {
  const dict = translations[lang] || translations.en;
  const parts = path.split('.');
  let cur = dict;
  for (const part of parts) {
    if (cur && Object.prototype.hasOwnProperty.call(cur, part)) {
      cur = cur[part];
    } else {
      return path;
    }
  }
  return cur;
}
