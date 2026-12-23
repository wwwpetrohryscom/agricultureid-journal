import { createHash } from 'node:crypto';
import { journalUrl, SITE } from './site';

export const dimensions = { width: 1200, height: 630 } as const;

/** Bump the layout revision when changing the illustration or typography. */
export function socialImage(path: string, title: string) {
  const key = createHash('sha256')
    .update(JSON.stringify(['field-1', journalUrl(path), title]))
    .digest('hex')
    .slice(0, 20);
  return {
    url: journalUrl('social/' + key + '.png'),
    ...dimensions,
    type: 'image/png',
    alt:
      title === SITE.name ? 'Agricultural research, data and analysis' : title,
  };
}
