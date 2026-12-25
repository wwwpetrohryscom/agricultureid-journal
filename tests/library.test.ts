import { describe, it, expect } from 'vitest';
import {
  decode,
  empty,
  MAX_RECENT,
  MAX_SAVED,
  readable,
  section,
  update,
  type Library,
} from '../lib/library/store';
const record = (n: number) => ({
  path: '/crops/item-' + n,
  title: 'Item ' + n,
});
describe('Personal library shared by AgricultureID and Journal', () => {
  it('starts empty and does not record visits until enabled', () => {
    expect(decode(null)).toEqual(empty);
    expect(update(empty, { type: 'visit', item: record(1) })).toBe(empty);
  });
  it('keeps unique recent pages in last-visit order and leaves saved pages alone', () => {
    let data: Library = update(empty, { type: 'enable' });
    data = update(data, { type: 'save', item: record(1) });
    for (let n = 0; n < MAX_RECENT + 2; n++)
      data = update(data, { type: 'visit', item: record(n) });
    data = update(data, { type: 'visit', item: record(2) });
    expect(data.recent.length).toBe(MAX_RECENT);
    expect(data.recent[0]).toEqual(record(2));
    expect(data.recent.filter((x) => x.path === record(2).path)).toHaveLength(
      1,
    );
    expect(update(data, { type: 'clearRecent' }).remember).toBe(true);
    expect(update(data, { type: 'disable' })).toEqual({
      ...empty,
      saved: [record(1)],
    });
  });
  it('bounds saved entries and round trips the public fields', () => {
    let data = empty;
    for (let n = 0; n < MAX_SAVED + 1; n++)
      data = update(data, { type: 'save', item: record(n) });
    expect(data.saved).toHaveLength(MAX_SAVED);
    expect(data.saved).toContainEqual(record(0));
    expect(decode(JSON.stringify(data))).toEqual(data);
    expect(update(data, { type: 'clearSaved' })).toEqual(empty);
  });
  it('handles damaged storage safely and ignores invalid paths', () => {
    expect(decode('bad')).toEqual(empty);
    for (const path of [
      '/',
      '/search',
      '/journal/search',
      '/my-agricultureid',
      '//example.org/a',
      '/../path',
      'javascript:alert(1)',
      '/crops/wheat?q=raw',
      '/crops/wheat#location',
      '/\\example.org/p',
    ])
      expect(readable(path)).toBe(false);
    const item = {
      path: '/journal/data/harvest',
      title: 'Harvest',
      notes: 'ignored',
    };
    expect(section(item.path)).toBe('Journal');
    expect(
      decode(
        JSON.stringify({
          remember: 'yes',
          recent: [item],
          saved: [item, item, {}, null],
        }),
      ),
    ).toEqual({ ...empty, saved: [{ path: item.path, title: item.title }] });
  });
});
