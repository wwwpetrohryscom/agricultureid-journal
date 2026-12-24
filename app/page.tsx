import { BrowseList } from '@/components/journal/BrowseList';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { PublicationCard } from '@/components/journal/PublicationCard';
import { buildMetadata } from '@/lib/metadata';
import { journalSchema } from '@/lib/schema';
import { SITE } from '@/lib/site';
import {
  activeSections,
  featuredPublications,
  leadPublication,
  promotedPublications,
} from '@/lib/publications';
import { SECTION_DESCRIPTION, SECTION_LABEL } from '@/types/publication';

export const metadata: Metadata = buildMetadata({
  title: SITE.name,
  description: SITE.description,
});

/**
 * The front page of a publication, not a reverse-chronological blog.
 *
 * A lead, then what is new, then the sections that actually hold something.
 * Sections with nothing in them are absent entirely — an empty section on a
 * front page advertises a promise the publication has not kept.
 */
export default async function JournalHome() {
  const lead = await leadPublication();
  const featured = await featuredPublications();
  const all = await promotedPublications();
  const sections = await activeSections();
  const leadSlugs = new Set([lead?.slug, ...featured.map((f) => f.slug)]);
  const latest = all.filter((p) => !leadSlugs.has(p.slug)).slice(0, 8);

  return (
    <Container className="py-8 lg:py-10">
      <JsonLd data={journalSchema()} />

      {/*
        The front page needs an h1, and the publication's name is what it is
        about. It is visually hidden because the masthead already renders the
        name in the header — showing it twice would be redundant to a sighted
        reader while its absence leaves a screen-reader user, and a crawler,
        with a page whose top-level heading is a single story.
      */}
      <h1 className="sr-only">
        {SITE.name} — {SITE.tagline}
      </h1>

      <nav
        aria-label="Browse the Journal"
        className="flex flex-wrap items-center gap-2 text-sm font-medium text-forest-800"
      >
        <a
          href="#latest"
          className="rounded-full bg-forest-800 px-4 py-2 text-white"
        >
          Latest
        </a>
        <a
          href="#archive"
          className="rounded-full border border-forest-200 px-4 py-2 hover:bg-forest-50"
        >
          Browse {all.length} articles ↓
        </a>
        <a
          href="#harvest-series"
          className="rounded-full border border-forest-200 px-4 py-2 hover:bg-forest-50"
        >
          Harvest series ↓
        </a>
        <Link
          href="/search"
          className="rounded-full border border-forest-200 px-4 py-2 hover:bg-forest-50"
        >
          Search Journal
        </Link>
      </nav>
      {latest.length > 0 && (
        <section id="latest" className="mt-8 scroll-mt-24" aria-label="Latest">
          <h2 className="font-serif text-2xl font-bold text-forest-900">
            Latest
          </h2>
          <div className="mt-2 grid gap-x-10 sm:grid-cols-2">
            {latest.map((p) => (
              <PublicationCard key={p.slug} p={p} variant="compact" />
            ))}
          </div>
        </section>
      )}

      <section
        id="archive"
        className="mt-10 scroll-mt-24 rounded-xl bg-parchment-50 p-4 sm:p-6"
      >
        <h2 className="font-serif text-2xl font-bold text-forest-900">
          All articles
        </h2>
        <p className="mt-1 text-sm text-ink-600">
          Search by topic, crop or country, or choose a section.
        </p>
        <BrowseList
          label="Find a Journal article"
          placeholder="Try rice, Kenya or harvest"
          groupLabel="All sections"
          entries={all.map((p) => ({
            name: p.title,
            group: SECTION_LABEL[p.section],
            keywords: [
              p.subtitle,
              p.description,
              ...p.tags,
              ...(p.geographies ?? []),
            ].join(' '),
          }))}
          layout="grid gap-3 sm:grid-cols-2"
          pageSize={8}
        >
          {all.map((p) => (
            <li key={p.section + p.slug}>
              <Link
                prefetch={false}
                href={'/' + p.section + '/' + p.slug}
                className="block h-full rounded-lg border border-ink-100 bg-white p-4 hover:border-forest-400"
              >
                <span className="text-xs font-medium text-ink-600">
                  {SECTION_LABEL[p.section]} · {p.datePublished}
                </span>
                <span className="mt-1 block font-serif text-lg leading-snug text-forest-900">
                  {p.title}
                </span>
              </Link>
            </li>
          ))}
        </BrowseList>
      </section>
      <section
        id="harvest-series"
        className="mt-12 scroll-mt-24"
        aria-label="Harvest calendar series"
      >
        <h2 className="font-serif text-xl text-forest-900">
          Changing harvest origins
        </h2>
        <p className="mt-1 text-sm text-ink-600">
          Follow each crop group from local harvest dates to the countries that
          cover them alone.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {harvestSeries.map((group) => (
            <div
              key={group.title}
              className="rounded-lg border border-ink-100 bg-parchment-50 p-4"
            >
              <h3 className="font-medium text-forest-900">{group.title}</h3>
              <ul className="mt-3 space-y-3 text-sm text-forest-800">
                {group.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="underline underline-offset-4"
                      href={item.href}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <div className="mt-12">
        {' '}
        {lead && (
          <section aria-label="Lead story">
            <PublicationCard p={lead} variant="lead" />
          </section>
        )}
        {featured.length > 0 && (
          <section className="mt-8" aria-label="Featured">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-ink-500">
              Featured
            </h2>
            <div className="mt-2 grid gap-x-10 sm:grid-cols-2">
              {featured.map((p) => (
                <PublicationCard key={p.slug} p={p} />
              ))}
            </div>
          </section>
        )}
      </div>
      <section className="mt-12" aria-label="Sections">
        <h2 className="font-serif text-xl text-forest-900">Sections</h2>
        <p className="mt-1 text-sm text-ink-600">
          Choose a section to see its articles and filter by topic.
        </p>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => {
            const n = all.filter((p) => p.section === s).length;
            return (
              <div
                key={s}
                className="rounded-lg border border-ink-100 bg-parchment-50 p-4"
              >
                <dt className="font-medium text-forest-900">
                  <Link href={`/${s}`} className="hover:underline">
                    {SECTION_LABEL[s]}
                  </Link>
                  <span className="ml-2 font-mono text-xs font-normal text-ink-500">
                    {n}
                  </span>
                </dt>
                <dd className="mt-1 text-sm text-ink-600">
                  {SECTION_DESCRIPTION[s]}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section className="mt-12 rounded-lg border border-ink-200 bg-parchment-50 p-5">
        <h2 className="font-serif text-lg text-forest-900">
          How to read this publication
        </h2>
        <p className="mt-2 text-sm text-ink-700">
          Every item carries its format, and the format is a claim about what
          the item is. A market brief reports what an agency released, with
          forecasts labelled as forecasts. A research note says whether a study
          was peer reviewed. A regulatory update says whether the rule is in
          force. Where a claim rests on a source, the source is listed on the
          page.
        </p>
        <p className="mt-3 text-sm">
          <Link
            href="/editorial-policy"
            className="text-forest-700 hover:underline"
          >
            Editorial policy
          </Link>
          {' · '}
          <Link
            href="/sourcing-policy"
            className="text-forest-700 hover:underline"
          >
            Sourcing policy
          </Link>
          {' · '}
          <Link href="/corrections" className="text-forest-700 hover:underline">
            Corrections
          </Link>
        </p>
      </section>
    </Container>
  );
}

const harvestSeries = [
  {
    title: 'Grains',
    links: [
      {
        href: '/data/grain-harvests-between-origins',
        title: 'Between two harvests',
      },
      {
        href: '/data/grain-calendar-gaps-after-a-third-origin',
        title: 'What a third origin adds',
      },
      {
        href: '/data/grain-harvest-dates-a-replacement-cannot-recover',
        title: 'Dates a replacement misses',
      },
      {
        href: '/data/grain-harvests-and-the-last-day-in-may',
        title: 'Keeping every grain date',
      },
      {
        href: '/data/grain-harvest-concentration-and-the-ninth-day',
        title: 'Who covers the grain dates?',
      },
    ],
  },
  {
    title: 'Oilseeds',
    links: [
      {
        href: '/data/oilseed-harvests-counting-days-once',
        title: 'Counting a date once',
      },
      {
        href: '/data/oilseed-harvest-days-that-count-twice',
        title: 'Where seasons overlap',
      },
      {
        href: '/data/oilseeds-when-annual-totals-hide-lost-weeks',
        title: 'When two months disappear',
      },
      {
        href: '/data/oilseed-harvests-and-three-country-overlap',
        title: 'Three countries in harvest',
      },
      {
        href: '/data/oilseeds-and-the-cost-of-a-lower-index',
        title: 'The cost of a lower index',
      },
    ],
  },
  {
    title: 'Roots and bulbs',
    links: [
      {
        href: '/data/root-and-bulb-harvests-across-new-year',
        title: 'Seasons across New Year',
      },
      {
        href: '/data/roots-and-bulbs-between-harvest-windows',
        title: 'Finding open weeks',
      },
      {
        href: '/data/roots-and-bulbs-coverage-after-a-country-drops-out',
        title: 'The December onion gap',
      },
      {
        href: '/data/potatoes-and-cassava-keeping-december-covered',
        title: 'The December handover',
      },
      {
        href: '/data/potato-and-cassava-same-share-different-gaps',
        title: 'Two harvest shares of 70%',
      },
    ],
  },
  {
    title: 'Vegetables',
    links: [
      {
        href: '/data/fresh-vegetables-two-origin-harvest-calendar',
        title: 'Comparing two origins',
      },
      {
        href: '/data/vegetable-harvest-gaps-for-a-buying-week',
        title: 'Timing a buying week',
      },
      {
        href: '/data/vegetables-how-much-of-a-full-year-survives',
        title: 'The February handover',
      },
      {
        href: '/data/vegetable-harvests-when-two-origins-drop-out',
        title: 'Losing two vegetable origins',
      },
      {
        href: '/data/vegetables-and-the-october-handover',
        title: 'The October handover',
      },
    ],
  },
];
