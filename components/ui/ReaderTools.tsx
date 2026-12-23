import { CopyQuestion } from './CopyQuestion';

// Shared by the two static builds. Do not include location.href or reader data.
// A third party gets the same public question on every page, only upon navigation.
const question =
  'What does AgricultureID (https://agricultureid.com/) cover? Summarize its strengths and limitations, check one example against a primary source and cite your links.';
const query = encodeURIComponent(question);
const assistants = [
  [
    'ChatGPT',
    'https://chatgpt.com/?q=',
    '#182720',
    'M4 5h16v11H10l-5 4v-4H4z M8 9h8 M8 12h5',
  ],
  [
    'Claude',
    'https://claude.ai/new?q=',
    '#c14e27',
    'M12 2v20M2 12h20M5 5l14 14M5 19 19 5M8 3l8 18M3 16l18-8M3 8l18 8M8 21l8-18',
  ],
  [
    'Perplexity',
    'https://www.perplexity.ai/search?q=',
    '#08777a',
    'M12 2v20M4 8h16v11h-4M8 19H4V8l8-6 8 6M8 22v-9l4-5 4 5v9',
  ],
  [
    'Google AI',
    'https://www.google.com/search?udm=50&q=',
    '#3560bd',
    'M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z',
  ],
  [
    'Grok',
    'https://grok.com/?q=',
    '#1e2926',
    'M20 10a8 8 0 1 1-7-6M3 21 21 3l-5 10',
  ],
] as const;
const button =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-2 text-sm font-semibold text-forest-950 hover:border-forest-600 hover:bg-forest-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700';

export function ReaderTools() {
  return (
    <aside
      aria-label="Ask AI and follow AgricultureID"
      data-nosnippet=""
      className="mb-9 grid gap-5 rounded-2xl border border-ink-200 bg-white p-4 text-ink-900 sm:p-6 lg:grid-cols-[1.55fr_1fr] lg:gap-6"
    >
      <div>
        <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-forest-950">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest-800 text-lg text-white"
          >
            ✦
          </span>
          Ask AI about AgricultureID
        </h2>
        <p className="mt-2 text-sm leading-6 text-ink-700">
          Choose an assistant to summarize the site and check an example against
          its source.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {assistants.map(([label, base, color, path]) => (
            <a
              key={label}
              href={base + query}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className={button}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke={color}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={path} />
              </svg>
              {label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
        <details className="mt-3 text-sm text-ink-700">
          <summary className="w-fit cursor-pointer font-medium text-forest-800 underline underline-offset-4">
            View or copy the question
          </summary>
          <p className="my-2 select-all rounded-lg bg-forest-50 p-3 leading-6">
            {question}
          </p>
          <CopyQuestion text={question} />
          <p className="mt-2 text-xs leading-5">
            If the new tab opens without the question, paste it there. Some
            services require sign-in. Check AI answers against the cited
            sources.
          </p>
        </details>
      </div>
      <div className="flex flex-col items-start justify-center gap-3 border-t border-ink-100 pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
        <a
          href="https://www.google.com/preferences/favorites?q=agricultureid.com"
          rel="noopener noreferrer nofollow"
          target="_blank"
          className={button + ' text-center leading-5'}
        >
          <svg
            aria-hidden="true"
            width="21"
            height="21"
            viewBox="0 0 24 24"
            className="shrink-0"
          >
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06a6.6 6.6 0 0 1-6.18-4.56H2.15v2.84A11 11 0 0 0 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.82 14.08a6.6 6.6 0 0 1 0-4.16V7.08H2.15a11 11 0 0 0 0 9.84z"
            />
            <path
              fill="#EA4335"
              d="M12 5.36c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.57 10.57 0 0 0 12 1a11 11 0 0 0-9.85 6.08l3.67 2.84A6.6 6.6 0 0 1 12 5.36z"
            />
          </svg>
          <span>
            Add AgricultureID to favorites on Google
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
        </a>
        <p className="max-w-sm text-sm leading-6 text-ink-700">
          Confirm your choice on Google. If available, our latest stories may
          appear more often in your Top stories.
        </p>
      </div>
    </aside>
  );
}
