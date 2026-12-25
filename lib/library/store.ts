// Same-origin format shared by AgricultureID and its independently built Journal.
// Store public article titles and bare site paths only. No account, visit times,
// search strings, selected dates, hash fragments or device identifiers.
export const LIBRARY = '/my-agricultureid';
export const KEY = 'agricultureid_library_v1';
export const MAX_SAVED = 200;
export const MAX_RECENT = 20;
export type Entry = { path: string; title: string };
export type Library = { saved: Entry[]; recent: Entry[]; remember: boolean };
export const empty: Library = { saved: [], recent: [], remember: false };
export function readable(path: string) {
  if (!/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(path) || path.length > 280)
    return false;
  if (/^\/journal\//.test(path))
    return /^\/journal\/[a-z0-9-]+\/[a-z0-9-]+$/.test(path);
  if (
    /^\/(?:my-agricultureid|search|privacy|contact|api|404|journal)(?:\/|$)/.test(
      path,
    )
  )
    return false;
  return (
    path.indexOf('/', 1) > 0 ||
    /(?:-explorer|-matrix|supply-calendar)$/.test(path)
  );
}
function entry(input: unknown): Entry | null {
  if (!input || typeof input !== 'object') return null;
  const { path, title } = input as Entry;
  if (
    typeof path !== 'string' ||
    !readable(path) ||
    typeof title !== 'string' ||
    !title.trim()
  )
    return null;
  return { path, title: title.replace(/\s+/g, ' ').trim().slice(0, 240) };
}
function list(raw: unknown, limit: number): Entry[] {
  const seen = new Set<string>();
  const result: Entry[] = [];
  if (Array.isArray(raw))
    for (const item of raw) {
      const valid = entry(item);
      if (!valid || seen.has(valid.path)) continue;
      result.push(valid);
      seen.add(valid.path);
      if (result.length >= limit) break;
    }
  return result;
}
export function decode(raw: string | null): Library {
  if (!raw || raw.length > 500000) return empty;
  try {
    const data = JSON.parse(raw);
    const remember = data?.remember === true;
    return {
      saved: list(data?.saved, MAX_SAVED),
      recent: remember ? list(data?.recent, MAX_RECENT) : [],
      remember,
    };
  } catch {
    return empty;
  }
}
export type Change =
  | { type: 'save' | 'visit'; item: Entry }
  | { type: 'unsave' | 'forget'; path: string }
  | { type: 'enable' | 'disable' | 'clearRecent' | 'clearSaved' };
export function update(state: Library, action: Change): Library {
  switch (action.type) {
    case 'save':
    case 'visit': {
      const item = entry(action.item);
      if (!item) return state;
      if (action.type === 'save') {
        if (
          state.saved.some((x) => x.path === item.path) ||
          state.saved.length >= MAX_SAVED
        )
          return state;
        return { ...state, saved: [item, ...state.saved] };
      }
      if (!state.remember || state.recent[0]?.path === item.path) return state;
      return {
        ...state,
        recent: [
          item,
          ...state.recent.filter((x) => x.path !== item.path),
        ].slice(0, MAX_RECENT),
      };
    }
    case 'unsave':
      return {
        ...state,
        saved: state.saved.filter((x) => x.path !== action.path),
      };
    case 'forget':
      return {
        ...state,
        recent: state.recent.filter((x) => x.path !== action.path),
      };
    case 'enable':
      return { ...state, remember: true };
    case 'disable':
      return { ...state, remember: false, recent: [] };
    case 'clearRecent':
      return { ...state, recent: [] };
    case 'clearSaved':
      return { ...state, saved: [] };
  }
}
export function section(path: string): string {
  const head = path.split('/')[1]!;
  const labels: Record<string, string> = {
    crops: 'Crops',
    fertilizers: 'Fertilizers',
    journal: 'Journal',
    countries: 'Countries & regions',
    'crop-calendars': 'Calendars',
    compare: 'Comparisons',
    tools: 'Tools',
    breeds: 'Breeds',
    cultivars: 'Varieties',
    'plant-nutrition': 'Plant nutrition',
  };
  return /^\/(?:global-|crop-season-|harvest-calendar-)/.test(path)
    ? 'Tools'
    : Object.hasOwn(labels, head)
      ? labels[head]!
      : 'Reference';
}
