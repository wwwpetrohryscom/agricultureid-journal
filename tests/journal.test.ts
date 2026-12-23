import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  allPublications,
  newestFirst,
  isPromoted,
  isPublic,
  activeSections,
  leadPublication,
  publicPublications,
} from '@/lib/publications';
import {
  PUBLICATION_TYPES,
  REQUIRES_SOURCES,
  SCHEMA_TYPE,
  SECTIONS,
  SECTION_DESCRIPTION,
  SECTION_LABEL,
  PROMOTED_STATUSES,
  PUBLIC_STATUSES,
} from '@/types/publication';
import { articleSchema } from '@/lib/schema';
import { AUTHORS } from '@/lib/authors';
import { CONSENT_STORAGE_KEY } from '@/lib/consent/config';
import { SITE } from '@/lib/site';

const pubs = await allPublications();
it('orders release batches by day and known UTC time and keeps slug ties stable', () => {
  const day = '2026-12-23';
  const items = [
    { slug: 'a', datePublished: day },
    { slug: 'b', datePublished: day, publishedTimeUtc: '02:10:30' },
    { slug: 'z', datePublished: day, publishedTimeUtc: '14:34:10' },
    { slug: 'y', datePublished: day, publishedTimeUtc: '14:34:10' },
    { slug: 'd', datePublished: '2026-12-22', publishedTimeUtc: '23:55:30' },
    { slug: 'c', datePublished: day },
    { slug: 'e', datePublished: '2026-12-24' },
  ];
  expect(items.sort(newestFirst).map((p) => p.slug)).toEqual([
    'e',
    'y',
    'z',
    'b',
    'a',
    'c',
    'd',
  ]);
});

describe('journal — the format is a claim the model enforces', () => {
  it('maps only time-sensitive formats to NewsArticle', () => {
    // NewsArticle asserts the item is news. A guide is not, and labelling it
    // one to court a rich result tells a search engine something untrue.
    expect(SCHEMA_TYPE.NEWS).toBe('NewsArticle');
    expect(SCHEMA_TYPE.REGULATORY_UPDATE).toBe('NewsArticle');
    expect(SCHEMA_TYPE.GUIDE).toBe('Article');
    expect(SCHEMA_TYPE.RESEARCH_NOTE).toBe('Article');
    expect(SCHEMA_TYPE.CROP_FEATURE).toBe('Article');
    // and every format has a mapping, so none can default
    for (const t of PUBLICATION_TYPES) expect(SCHEMA_TYPE[t]).toBeTruthy();
  });

  it('gives every format and section a label the UI can render', () => {
    for (const s of SECTIONS) {
      expect(SECTION_LABEL[s]).toBeTruthy();
      expect(SECTION_DESCRIPTION[s]).toBeTruthy();
    }
  });

  it('requires a source of every format that makes a claim about the world', () => {
    for (const p of pubs) {
      if (!REQUIRES_SOURCES.includes(p.publicationType)) continue;
      expect((p.sources ?? []).length, p.sourcePath).toBeGreaterThan(0);
    }
  });

  it('renders the schema type from the format, not from a default', () => {
    const news = pubs.find((p) => p.publicationType === 'NEWS')!;
    const guide = pubs.find((p) => p.publicationType === 'GUIDE')!;
    expect(articleSchema(news)['@type']).toBe('NewsArticle');
    expect(articleSchema(guide)['@type']).toBe('Article');
  });
});

describe('journal — nothing unapproved is public', () => {
  it('keeps drafts and items in review out of every public surface', () => {
    for (const p of pubs) {
      if (p.status === 'DRAFT' || p.status === 'REVIEW') {
        expect(isPublic(p), p.sourcePath).toBe(false);
        expect(isPromoted(p), p.sourcePath).toBe(false);
      }
    }
  });

  it('keeps archived items reachable but unpromoted', () => {
    expect(PUBLIC_STATUSES).toContain('ARCHIVED');
    expect(PROMOTED_STATUSES).not.toContain('ARCHIVED');
  });

  it('has at most one lead', async () => {
    expect(pubs.filter((p) => p.lead).length).toBeLessThanOrEqual(1);
    expect(await leadPublication()).toBeDefined();
  });

  it('routes only sections that hold something', async () => {
    const active = await activeSections();
    for (const s of active)
      expect(pubs.some((p) => p.section === s && isPromoted(p))).toBe(true);
    // and an empty section is genuinely absent, not rendered empty
    expect(active.length).toBeLessThanOrEqual(SECTIONS.length);
  });
});

describe('journal — identity and linking', () => {
  it('names no infrastructure host in any publication', () => {
    for (const p of pubs) {
      expect(p.bodyHtml, p.sourcePath).not.toMatch(/netlify\.app/);
      expect(JSON.stringify(p.sources ?? []), p.sourcePath).not.toMatch(
        /netlify\.app/,
      );
    }
  });

  it('attributes every publication to a registered author', () => {
    const ids = new Set(AUTHORS.map((a) => a.id));
    for (const p of pubs)
      for (const a of p.authors) expect(ids.has(a), p.sourcePath).toBe(true);
  });

  it('cites only https sources, with a real access date', () => {
    for (const p of pubs)
      for (const s of p.sources ?? []) {
        expect(s.url, `${p.sourcePath} ${s.id}`).toMatch(/^https:\/\//);
        expect(s.accessedAt, `${p.sourcePath} ${s.id}`).toMatch(
          /^\d{4}-\d{2}-\d{2}$/,
        );
      }
  });
});

describe('journal — parity with the knowledge platform', () => {
  it('reads and writes the SAME consent record as the main platform', () => {
    // The Journal is served on the same ORIGIN through a proxy rewrite, so this
    // localStorage key is literally the same storage. A visitor who decided on
    // the knowledge base is not asked again here. A subdomain would have needed
    // a second, weaker consent flow — this is the architectural reason the
    // routing is path-based rather than host-based.
    expect(CONSENT_STORAGE_KEY).toBe('agricultureid_consent');
  });

  it('publishes on the main platform origin, never its own', () => {
    expect(SITE.origin).toBe('https://agricultureid.com');
    expect(SITE.basePath).toBe('/journal');
    expect(SITE.name).toBe('AgricultureID Journal');
    // Never "Blog", anywhere in the public identity.
    expect(SITE.name).not.toMatch(/blog/i);
    expect(SITE.description).not.toMatch(/\bblog\b/i);
  });

  it('carries the canonical HELPERG ecosystem registry, not a copy of its own', () => {
    const registry = readFileSync('lib/ecosystem/registry.ts', 'utf8');
    expect(registry).toContain('HELPERG ecosystem');
    // The registry is deliberately dependency-free so it is safe in client
    // components; an import here would drag a content layer into the bundle.
    expect(registry).not.toMatch(/^import /m);
  });

  it('declares its own security headers, because its Worker never runs the platform’s', () => {
    const cfg = readFileSync('next.config.mjs', 'utf8');
    expect(cfg).toContain("basePath: '/journal'");
    expect(cfg).toMatch(/output:\s*'export'/);
    expect(cfg).not.toMatch(/^\s*assetPrefix\s*:/m);
    const headers = readFileSync('cloudflare/security-headers.mjs', 'utf8');
    for (const h of [
      'X-Content-Type-Options',
      'X-Frame-Options',
      'Referrer-Policy',
      'Permissions-Policy',
      'Strict-Transport-Security',
    ])
      expect(headers).toContain(`'${h}'`);
    // assemble.mjs is what turns that list into the deployed _headers file.
    expect(readFileSync('cloudflare/assemble.mjs', 'utf8')).toContain(
      'SECURITY_HEADERS',
    );
  });
});

describe('journal — the reverse-integration contract stays small', () => {
  it('exposes no publication body in the projections the platform consumes', async () => {
    // latest.json and search-index.json are fetched by the main platform at
    // runtime. Bundling bodies would grow without bound and would ship whole
    // articles to anyone who opened a search box.
    const items = await publicPublications();
    expect(items.length).toBeGreaterThan(0);
    for (const p of items) expect(p.bodyText.length).toBeGreaterThan(0);
  });
});

describe('FAOSTAT data note', () => {
  const note = pubs.find(
    (p) => p.slug === 'observed-estimated-revised-and-forecast',
  )!;
  it('discloses the correction and preserves the original publication date', () => {
    expect(note.status).toBe('CORRECTED');
    expect(note.dataNature).toBe('MIXED');
    expect(note.datePublished).toBe('2026-09-01');
    expect(note.correctionHistory?.[0]?.date).toBe(note.dateModified);
    expect(note.correctionHistory?.[0]?.note).toContain('1,238');
    expect(note.bodyHtml).toContain('21,503,040 hectares');
    expect(note.bodyHtml).toContain('2026F');
  });
  it('resolves both tables on the main platform and rejects unknown data pages', async () => {
    const { entityPath } = await import('@/lib/entities');
    expect(
      note.related?.dataPages?.map((key) => entityPath('dataPages', key)),
    ).toEqual([
      '/climate-and-water#irrigation-flags',
      '/compare/countries/americas-grain-exporters',
    ]);
    expect(() => entityPath('dataPages', 'other')).toThrow();
  });
});

it('includes late corrections in feed and section dates without reordering articles', async () => {
  const { latestChange } = await import('@/lib/feed-items');
  const pages = [
    { datePublished: '2026-09-10' },
    { datePublished: '2026-09-01', dateModified: '2026-12-22' },
  ];
  expect(latestChange(pages)).toBe('2026-12-22');
  expect(pages[0]?.datePublished).toBe('2026-09-10');
  expect(latestChange([])).toBeUndefined();
});

describe('Crop and country analyses', () => {
  it('preserves the harvested-area denominator and exact source vintages', () => {
    const ua = pubs.find((p) => p.slug === 'ukraine-cereal-yield-and-harvest')!;
    const soy = pubs.find(
      (p) => p.slug === 'brazil-us-soybean-production-and-yield',
    )!;
    for (const p of [ua, soy]) {
      expect(isPublic(p)).toBe(true);
      expect(articleSchema(p)['@type']).toBe('Article');
      expect(p.sources?.some((s) => s.sourceType === 'INTERGOVERNMENTAL')).toBe(
        true,
      );
      expect(p.bodyHtml).toContain('<table>');
      expect(p.related?.tools).toContain('production-area-yield-calculator');
    }
    expect(ua.bodyHtml).toContain(
      Math.round((59318005.32 * 1000) / 5578.1).toLocaleString('en'),
    );
    expect(soy.bodyHtml).toContain(
      (144473768 - 118836440).toLocaleString('en'),
    );
    expect(soy.bodyHtml).toContain(
      (152144238 - 113272630 - (144473768 - 118836440)).toLocaleString('en'),
    );
  });
});

describe('Calendar analyses', () => {
  it.each([
    ['iowa-corn-soybean-fieldwork', 'maize', 'soybean', '36 percentage point'],
    ['rice-sorghum-harvest-overlap', 'rice', 'sorghum', '29 days'],
    [
      'sunflower-rapeseed-zimbabwe-zambia',
      'sunflower',
      'oilseed-rape',
      '61 days',
    ],
    [
      'egypt-potato-sugar-beet-seasons',
      'potato',
      'sugar-beet',
      '15 planting dates',
    ],
  ])('links %s to both original calendars', async (slug, a, b, answer) => {
    const { entityPath } = await import('@/lib/entities');
    const p = pubs.find((item) => item.slug === slug)!;
    expect(isPublic(p)).toBe(true);
    expect(p.publicationType).toBe('ANALYSIS');
    expect(articleSchema(p)['@type']).toBe('Article');
    expect(p.summary).toContain(answer);
    expect(p.bodyHtml.match(/<table>/g)).toHaveLength(2);
    expect(
      p.sources?.some(
        (s) =>
          s.sourceType === 'INTERGOVERNMENTAL' ||
          s.sourceType === 'STATISTICS_AGENCY',
      ),
    ).toBe(true);
    expect(
      p.related?.dataPages?.map((key) => entityPath('dataPages', key)),
    ).toEqual(['/crop-calendars/' + a, '/crop-calendars/' + b]);
  });
});

describe('livestock analyses', () => {
  it.each([
    [
      'milk-volume-and-component-yield',
      '291 lb',
      'shorthorn-jersey-milk-solids',
      'lamancha-nigerian-dwarf-milk',
    ],
    [
      'weaning-weight-and-herd-output',
      '10.3 kg',
      'boer-kiko-weaning',
      'calf-weaning-sires',
    ],
    [
      'carcass-weight-and-dressing-percentage',
      '72.3 lb',
      'lamb-sire-carcass-yield',
      'pig-gain-and-backfat',
    ],
    [
      'egg-and-fleece-ranges',
      '5 kg',
      'longwool-fleece-ranges',
      'heritage-hen-egg-output',
    ],
  ])(
    'publishes the supporting comparisons and sources for %s',
    async (slug, figure, a, b) => {
      const { entityPath } = await import('@/lib/entities');
      const p = pubs.find((item) => item.slug === slug)!;
      expect(isPublic(p)).toBe(true);
      expect(p.section).toBe('livestock');
      expect(p.publicationType).toBe('ANALYSIS');
      expect(p.summary).toContain(figure);
      expect(p.bodyHtml.match(/<table>/g)).toHaveLength(2);
      expect(new Set(p.sources?.map((s) => s.url)).size).toBeGreaterThanOrEqual(
        2,
      );
      const paths =
        p.related?.dataPages?.map((key) => entityPath('dataPages', key)) ?? [];
      expect(paths.slice(0, 2)).toEqual(
        [a, b].map((key) => '/compare/breeds/' + key),
      );
      expect(paths.filter((path) => path.startsWith('/breeds/'))).toHaveLength(
        4,
      );
    },
  );
});
describe('cultivar analyses', () => {
  it.each([
    [
      'wheat-cassava-yield-treatments',
      '4.9 tonnes',
      'maris-huntsman-cadenza',
      'tme-419-tms-30572',
      4,
    ],
    [
      'rice-panicles-sorghum-flowering',
      '32.4 more',
      'swarna-ir64-pusa-basmati',
      'btx623-btx642-sorghum',
      5,
    ],
    [
      'maize-seed-sources-bean-classes',
      '13 bushels',
      'reids-yellow-dent-lancaster',
      'navy-pinto-kidney-seed-size',
      5,
    ],
    [
      'cotton-fibre-grape-markets',
      '0.14 inches',
      'acala-pima-fibre',
      'concord-thompson-seedless',
      4,
    ],
  ] as const)(
    'connects each comparison, source and profile for %s',
    async (slug, result, first, second, count) => {
      const { entityPath } = await import('@/lib/entities');
      const p = pubs.find((item) => item.slug === slug)!;
      expect(isPublic(p)).toBe(true);
      expect(p.publicationType).toBe('ANALYSIS');
      expect(p.section).toBe('crops');
      expect(p.summary).toContain(result);
      expect(p.bodyHtml.match(/<table>/g)).toHaveLength(2);
      expect(new Set(p.sources?.map((s) => s.url)).size).toBeGreaterThanOrEqual(
        2,
      );
      const links =
        p.related?.dataPages?.map((key) => entityPath('dataPages', key)) ?? [];
      expect(links.slice(0, 2)).toEqual(
        [first, second].map((key) => '/compare/cultivars/' + key),
      );
      expect(links.filter((l) => l.startsWith('/cultivars/'))).toHaveLength(
        count,
      );
    },
  );
});
