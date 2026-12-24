---
slug: 'vegetables-how-much-of-a-full-year-survives'
title: 'How much of a full cucumber or watermelon calendar survives?'
subtitle: 'Check the exact weeks that depend on a single country'
description: 'Find the cucumber and watermelon dates exposed by removing one origin, then compare the results with turnip and cabbage records across different groups of countries.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '01:42:00'
authors: ['agricultureid-data']
tags: ['Cucumber', 'Watermelon', 'Turnip', 'Cabbage', 'Vegetable calendars']
geographies:
  [
    'Chad',
    'Morocco',
    'Tunisia',
    'Sudan',
    'Togo',
    'Cabo Verde',
    'Pakistan',
    'Nepal',
    'Myanmar',
    'Ghana',
  ]
summary: 'Two groups cover 365 dates before a country is removed. In one, 74 dates are still missing after a replacement. In the other, the remaining loss is 60 days. Each break starts in a different month.'
keyPoints:
  [
    'Sudan restores the cucumber dates from November 1 through February 15.',
    'The first watermelon date still missing is September 1.',
    'Togo restores all 31 exclusive turnip dates lost with Pakistan.',
  ]
sources:
  - id: source-fao
    title: Crop Calendar by country, crop and activity
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://data.apps.fao.org/catalog/dataset/crop-calendar-by-country-crop-and-activity
    supports: Source calendar with sowing and harvest activities by crop and zone.
  - id: source-faohelp
    title: Crop Calendar and agroecological zones
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://www.fao.org/sustainable-development-goals-helpdesk/transform/article-detail/crop-calendar/en
    supports: Geographic scope and intended use of the FAO Crop Calendar.
  - id: source-held
    title: Regional calendar records, September 3, 2026 extract
    organization: AgricultureID
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/2dcd0698a1877c9d5a6eaf83023b5e9c5a163ab2/data/calendars/fao.ts
    supports: 'Planting and harvest records for CPV001, CPV005, GHA001, MAR001, MAR002, MAR003, MMR001, MMR002, MMR006, NPL001, NPL002, PAK014, SDN001, SDN002, TCD001, TCD002, TGO001, TGO004, TUN004. The date counts and comparisons are AgricultureID calculations.'
  - id: source-sessions
    title: FAO Crop Calendar local seasons
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-24'
    url: https://api-cropcalendar.apps.fao.org/
    supports: Paired sowing and harvest dates for the same crop and zone, checked against the aggregate table.
related:
  dataPages:
    [
      'global-crop-supply-resilience-explorer',
      'global-crop-supply-gap-explorer',
      'global-crop-supply-calendar',
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'cucumber-replacing-chad-with-sudan',
      'watermelon-replacing-morocco-with-pakistan',
      'turnip-replacing-pakistan-with-togo',
      'cabbage-replacing-myanmar-with-cabo-verde',
      'cucumber-calendar',
      'watermelon-calendar',
      'turnip-calendar',
      'cabbage-calendar',
    ]
---

## When the February handover fails

Take a week beginning February 14. A cucumber calendar combining Chad, Morocco and Tunisia covers all seven dates. After replacing Chad with Sudan, only February 14 and 15 remain. The next recorded harvest in the revised group begins May 1 in Tunisia.

The original calendar covers every date of the year. Chad alone accounts for November 1 through April 30. Its two seasonal records open a month apart and close together. Removing them takes away 181 dates. Sudan restores 107. A second Sudanese harvest falls inside the Moroccan season, so it adds another country to some dates but leaves the February handover unchanged.

## The same starting total, a different break

| Vegetable  | Country removed | Exclusive days | Alternative | Recovered | Still missing from original |
| ---------- | --------------- | -------------: | ----------- | --------: | --------------------------: |
| Cucumber   | Chad            |            181 | Sudan       |       107 |                          74 |
| Watermelon | Morocco         |            183 | Pakistan    |       123 |                          60 |
| Turnip     | Pakistan        |             31 | Togo        |        31 |                           0 |
| Cabbage    | Myanmar         |            113 | Cabo Verde  |        21 |                          92 |

The watermelon group starts with Morocco, Togo and Cabo Verde. Pakistan can take over on May 1, immediately after the close in Togo. Its season ends August 31. Cabo Verde opens October 31, leaving September and the first 30 days of October without coverage. A team looking for an early September harvest would find no match in the revised group.

## How to read a complete recovery

Pakistan supplies a six-month turnip window. Nepal and Tunisia already cover five of those months between them. October is the entire loss when Pakistan drops out. Togo covers October and also adds June through August. The group still lacks April and May, just as it did at the start.

For cabbage, Myanmar contributes both January and late-year dates to a group with Ghana and Tunisia. Cabo Verde restores September 10–30. None of the January loss is recovered. A reader concerned with a January inspection can set that alternative aside even though it improves the annual count.

These examples use recurring FAO dates, include the opening and closing days and set whole-year records aside. Weather, grading, volume and transit can change what a buyer receives. The dates identify which local harvests merit a call to a grower.

## Further reading

- [Which vegetable dates survive any two country losses?](/journal/data/vegetable-harvests-when-two-origins-drop-out)
- [Why does a longer onion calendar still lose a week?](/journal/data/roots-and-bulbs-coverage-after-a-country-drops-out)
- [Which weeks disappear in a monthly vegetable calendar?](/journal/data/vegetable-harvest-gaps-for-a-buying-week)
- [When can a produce buyer compare two origins in the same week?](/journal/data/fresh-vegetables-two-origin-harvest-calendar)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
