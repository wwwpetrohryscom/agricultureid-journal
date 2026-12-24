---
slug: 'oilseed-harvests-counting-days-once'
title: 'How many harvest days do four sunflower zones cover?'
subtitle: 'Four local windows illustrate the difference between duration and coverage'
description: 'Trace sunflower harvests through Mali, Myanmar, Eswatini and Morocco. Compare 304 covered dates with soybean overlaps and sesame gaps.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '23:18:46'
authors: ['agricultureid-data']
tags: ['Sunflower', 'Oilseeds', 'Soybean', 'Supply calendar']
geographies:
  [
    'Mali',
    'Myanmar',
    'Eswatini',
    'Morocco',
    'Sierra Leone',
    'Kenya',
    'Zimbabwe',
    'Somalia',
    'Tanzania',
    'Liberia',
    'Guinea',
  ]
summary: 'Four selected sunflower harvests follow each other from October through July. The calculation changes for soybean, where two boundary dates appear twice, and for sesame, where two ten-day breaks matter.'
keyPoints:
  [
    'Four sunflower entries cover 304 different dates.',
    'Soybean windows add up to 275 days but cover 273 distinct dates.',
    'Two groundnut records share exactly the last seven dates of July.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/c6541c0e30dd298c4cbef8f367ad136313df8d14/data/calendars/fao.ts
    supports: 'Planting and harvest records for GIN008, KEN022, KEN026, LBR001, MAR001, MLI004, MMR001, SLE001, SOM003, SWZ002, TZA004, ZWE002. The date counts and comparisons are AgricultureID calculations.'
  - id: source-sessions
    title: FAO Crop Calendar local seasons
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://api-cropcalendar.apps.fao.org/
    supports: Paired sowing and harvest dates for the same crop and zone, checked against the aggregate table.
related:
  dataPages:
    [
      'global-crop-supply-calendar',
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'sunflower-mali-myanmar-eswatini-morocco',
      'soybean-sierra-leone-kenya-zimbabwe',
      'sesame-somalia-tanzania-kenya',
      'groundnut-liberia-guinea',
      'sunflower-calendar',
      'soybean-calendar',
      'sesame-calendar',
      'groundnut-calendar',
    ]
---

## Follow the sunflower harvest into the next year

A seed crusher checking the usual timing of sunflower harvests could start in Mali in October and move through three more origins by July. For these four growing zones every closing date is followed immediately by the next opening.

| Selected zone   | Harvest               | Days |
| --------------- | --------------------- | ---- |
| Mali MLI004     | October 1–December 31 | 92   |
| Myanmar MMR001  | January 1–February 28 | 59   |
| Eswatini SWZ002 | March 1–May 31        | 92   |
| Morocco MAR001  | June 1–July 31        | 61   |

The sum is 304. August and September account for the remaining 61 days of the recurring calendar. No two windows share a date, so adding the lengths works in this example. A shift in one closing date could change that.

## A soybean calculation that counts twice

In Sierra Leone the selected soybean harvest runs from September 1 to January 31. Kenya’s KEN022 opens on January 31 and closes on March 1, the opening day in Zimbabwe’s ZWE002.

Adding 153, 30 and 92 gives 275 days. January 31 and March 1 each occur twice. Count each date once and the result is 273. Drop Kenya from this selection and all 28 February dates disappear. Those dates show what the middle origin contributes on its own.

## Choose a question before counting

For sesame, the chosen Somali period ends January 30. The Tanzanian period starts February 10. January 31 and the next nine dates make a ten-day gap. The next break, between June 20 in Tanzania and July 1 in Kenya, is also ten days.

For a simultaneous inspection of groundnut harvesting, concentrate on overlap. Liberia’s LBR001 and Guinea’s GIN008 share July 25 to 31. The same seven dates count once towards total coverage and seven times towards the number of days with two possible origins. Confirm grade, actual seed availability and transport before booking an inspection.

## Further reading

- [How long is the gap between two grain harvests?](/journal/data/grain-harvests-between-origins)
- [See how overlapping harvests change fresh vegetable coverage](/journal/data/fresh-vegetables-two-origin-harvest-calendar)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
