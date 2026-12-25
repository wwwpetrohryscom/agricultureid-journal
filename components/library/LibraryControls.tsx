'use client';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import {
  decode,
  empty,
  KEY,
  LIBRARY,
  MAX_SAVED,
  readable,
  update,
  type Change,
  type Entry,
  type Library,
} from '@/lib/library/store';

type Snapshot = Library & { ready: boolean; error: string };
const initial: Snapshot = { ...empty, ready: false, error: '' };
let snapshot = initial;
const listeners = new Set<() => void>();
const warning =
  'Browser storage is unavailable or full. Changes could not be saved.';
function publish(data: Library, error = '') {
  snapshot = { ...data, ready: true, error };
  listeners.forEach((fn) => fn());
}
function refresh() {
  try {
    publish(decode(window.localStorage.getItem(KEY)));
  } catch {
    publish(empty, location.pathname === LIBRARY ? warning : '');
  }
}
function storage(event: StorageEvent) {
  if (event.key === KEY || event.key === null) refresh();
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  if (listeners.size === 1) {
    refresh();
    window.addEventListener('storage', storage);
    window.addEventListener('pageshow', refresh);
  }
  return () => {
    listeners.delete(fn);
    if (!listeners.size) {
      window.removeEventListener('storage', storage);
      window.removeEventListener('pageshow', refresh);
    }
  };
}
const get = () => snapshot;
const ssr = () => initial;
export function useLibrary() {
  return useSyncExternalStore(subscribe, get, ssr);
}
export function change(action: Change) {
  // Re-read before writing. A different tab may have cleared the collection
  // or disabled recording before its storage event reached this document.
  try {
    const store = window.localStorage;
    const previous = decode(store.getItem(KEY));
    const next = update(previous, action);
    if (
      action.type === 'save' &&
      next === previous &&
      previous.saved.length >= MAX_SAVED
    ) {
      publish(
        previous,
        'Your saved list is full. Remove one of the 200 saved pages to add another.',
      );
      return;
    }
    if (next !== previous) {
      if (!next.remember && !next.saved.length) store.removeItem(KEY);
      else store.setItem(KEY, JSON.stringify(next));
      publish(next);
    }
  } catch {
    publish(snapshot, warning);
  }
}
export function Bookmark({ filled = false }: { filled?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-4.5L5 21Z" />
    </svg>
  );
}
export function SaveButton({
  item,
  compact = false,
}: {
  item: Entry;
  compact?: boolean;
}) {
  const library = useLibrary();
  const saved = library.saved.some((row) => row.path === item.path);
  const label = (saved ? 'Remove from saved: ' : 'Save ') + item.title;
  return (
    <button
      data-save={item.path}
      type="button"
      aria-pressed={saved}
      aria-label={label}
      title={label}
      disabled={!library.ready}
      onClick={() =>
        change(
          saved ? { type: 'unsave', path: item.path } : { type: 'save', item },
        )
      }
      className={
        'inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border text-sm font-semibold shadow-sm transition-colors focus-visible:ring-2 focus-visible:ring-forest-700 ' +
        (compact ? 'w-11' : 'px-4') +
        ' ' +
        (saved
          ? 'border-forest-800 bg-forest-800 text-white hover:bg-forest-900'
          : 'border-ink-100 bg-white text-forest-800 hover:border-forest-500 hover:bg-forest-50')
      }
    >
      <Bookmark filled={saved} />
      {!compact && (saved ? 'Saved' : 'Save')}
    </button>
  );
}
export function LibraryLink({
  href = LIBRARY,
  full = false,
}: {
  href?: string;
  full?: boolean;
}) {
  const { saved } = useLibrary();
  return (
    <a
      href={href}
      aria-label="My AgricultureID"
      title="My AgricultureID"
      className={
        'relative inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg text-sm font-semibold text-forest-800 hover:bg-forest-50 ' +
        (full ? '' : 'xl:px-2')
      }
    >
      <Bookmark filled={saved.length > 0} />
      <span className={full ? '' : 'hidden xl:inline'}>My AgricultureID</span>
      {saved.length > 0 && (
        <span
          className={
            'rounded-full bg-forest-800 px-1.5 text-xs text-white ' +
            (full ? '' : 'absolute right-0 top-0 xl:static')
          }
        >
          {saved.length}
        </span>
      )}
    </a>
  );
}
export function PageActions({
  libraryHref = LIBRARY,
}: {
  libraryHref?: string;
}) {
  const path = usePathname();
  const [item, setItem] = useState<Entry | null>(null);
  const { error } = useLibrary();
  useEffect(() => {
    let frame = 0;
    function onPage() {
      frame = requestAnimationFrame(() => {
        const actual = location.pathname;
        const canonical = document.querySelector<HTMLLinkElement>(
          'link[rel="canonical"]',
        );
        const title = document.querySelector('main h1')?.textContent?.trim();
        if (
          !readable(actual) ||
          !title ||
          !canonical ||
          new URL(canonical.href).pathname !== actual
        ) {
          setItem(null);
          return;
        }
        const current = { path: actual, title };
        setItem(current);
        if (snapshot.remember && document.visibilityState === 'visible')
          change({ type: 'visit', item: current });
      });
    }
    function restore(event: PageTransitionEvent) {
      if (event.persisted) onPage();
    }
    function visible() {
      if (document.visibilityState === 'visible') {
        onPage();
        document.removeEventListener('visibilitychange', visible);
      }
    }
    onPage();
    if (document.visibilityState !== 'visible')
      document.addEventListener('visibilitychange', visible);
    window.addEventListener('pageshow', restore);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pageshow', restore);
      document.removeEventListener('visibilitychange', visible);
    };
  }, [path]);
  return (
    <>
      {item && (
        <div data-page-actions className="border-b border-ink-100 bg-forest-50">
          <div className="mx-auto flex max-w-content items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
            <a
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest-800 hover:underline"
              href={libraryHref + '#recent'}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 4v5h5M4 8a9 9 0 1 1-1 7M12 7v5l3 2" />
              </svg>
              Recently Viewed
            </a>
            <SaveButton item={item} />
          </div>
        </div>
      )}
      {error && path !== LIBRARY && (
        <p
          role="alert"
          className="sticky top-12 z-30 bg-amber-50 px-4 py-3 text-center text-sm text-ink-900"
        >
          {error}
        </p>
      )}
    </>
  );
}
