'use client';
import { Children, useEffect, useMemo, useState, type ReactNode } from 'react';

type Entry = { name: string; group?: string; keywords?: string };
const clean = (value: string) =>
  value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const field =
  'w-full min-w-0 rounded-lg border border-ink-200 bg-white px-3 py-3 text-base text-ink-900 focus:border-forest-700 focus:outline-offset-2';

// Children remain server-rendered, including all links when scripting is off.
export function BrowseList({
  entries,
  children,
  label,
  placeholder,
  groupLabel = 'All groups',
  pageSize = 12,
  layout = 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3',
}: {
  entries: Entry[];
  children: ReactNode;
  label: string;
  placeholder: string;
  groupLabel?: string;
  pageSize?: number;
  layout?: string;
}) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('');
  const [limit, setLimit] = useState<number | null>(null);
  useEffect(() => {
    setLimit(pageSize);
    // The series follows the full server-rendered archive. When that archive
    // switches to its first page, keep shared links on the intended section.
    if (location.hash !== '#harvest-series') return;
    let frame = 0;
    function alignSeries() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (location.hash === '#harvest-series')
            document
              .getElementById('harvest-series')
              ?.scrollIntoView({ block: 'start', behavior: 'instant' });
        });
      });
    }
    alignSeries();
    if (document.readyState !== 'complete')
      window.addEventListener('load', alignSeries, { once: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('load', alignSeries);
    };
  }, [pageSize]);
  const options = useMemo(
    () =>
      Array.from(
        new Set(entries.map((e) => e.group).filter((g): g is string => !!g)),
      ).sort((a, b) => a.localeCompare(b, 'en')),
    [entries],
  );
  const rows = Children.toArray(children);
  const index = useMemo(
    () =>
      entries.map(({ name, keywords, group }) => ({
        name: clean(name),
        terms: clean([name, keywords, group].join(' ')),
      })),
    [entries],
  );
  const needle = clean(query);
  const matches = entries
    .map((item, i) => ({ item, i }))
    .filter(
      ({ item, i }) =>
        (!group || item.group === group) &&
        needle.split(' ').every((t) => index[i]!.terms.includes(t)),
    );
  if (needle) {
    const rank = (i: number) =>
      index[i]!.name === needle
        ? 0
        : index[i]!.name.startsWith(needle)
          ? 1
          : index[i]!.name.includes(needle)
            ? 2
            : 3;
    matches.sort((a, b) => rank(a.i) - rank(b.i));
  }
  const shown = matches.slice(0, limit ?? matches.length);
  function clear() {
    setQuery('');
    setGroup('');
    setLimit(pageSize);
  }
  return (
    <div className="mt-4" data-directory={label}>
      {limit !== null && (
        <div className="mb-4 space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="block min-w-0 flex-1">
              <span className="sr-only">{label}</span>
              <input
                type="search"
                autoComplete="off"
                className={field}
                placeholder={placeholder}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(pageSize);
                }}
              />
            </label>
            {options.length > 1 && (
              <label className="block min-w-0 sm:w-64">
                <span className="sr-only">{groupLabel}</span>
                <select
                  className={field}
                  value={group}
                  onChange={(e) => {
                    setGroup(e.target.value);
                    setLimit(pageSize);
                  }}
                >
                  <option value="">{groupLabel}</option>
                  {options.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-600">
            <span role="status">
              {matches.length
                ? 'Showing ' + shown.length + ' of ' + matches.length
                : 'No matches. Try a shorter name or clear the filters.'}
            </span>
            {(query || group) && (
              <button
                type="button"
                className="font-semibold text-forest-800 underline underline-offset-4"
                onClick={clear}
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      )}
      <ul className={layout}>{shown.map(({ i }) => rows[i])}</ul>
      {limit !== null && shown.length < matches.length && (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            className="rounded-lg bg-forest-800 px-4 py-3 text-sm font-semibold text-white hover:bg-forest-900"
            onClick={() => setLimit(limit + pageSize)}
            type="button"
          >
            Show {Math.min(matches.length - shown.length, pageSize)} more
          </button>
          {matches.length > limit + pageSize && (
            <button
              className="px-3 py-3 text-sm font-medium text-forest-800 underline underline-offset-4"
              type="button"
              onClick={() => setLimit(matches.length)}
            >
              Show all {matches.length}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
