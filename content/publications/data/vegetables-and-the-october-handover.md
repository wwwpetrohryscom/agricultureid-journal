---
slug: 'vegetables-and-the-october-handover'
title: 'What happens to vegetable harvest coverage on October 31?'
subtitle: 'One shared watermelon date, four turnip origins and a day with no cucumber harvest'
description: 'Check October 31 and November 1 across four vegetable calendars. See which harvests overlap, which change countries and where an existing gap ends.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '16:06:32'
authors: ['agricultureid-data']
tags: ['Watermelon', 'Turnip', 'Cabbage', 'Cucumber', 'Harvest concentration']
geographies:
  [
    'Cabo Verde',
    'Pakistan',
    'Chad',
    'Tunisia',
    'Chile',
    'Morocco',
    'Togo',
    'Niger',
    'Nepal',
    'Ghana',
    'Myanmar',
    'Somalia, Fed. Rep.',
  ]
summary: 'The same two dates produce four different handovers. A daily check explains what annual country shares cannot show about the next harvest.'
keyPoints:
  [
    'Morocco shares October 31 with Cabo Verde in watermelon.',
    'All four turnip countries have harvests on November 1.',
    'The cabbage harvest in Ghana starts nine days after Myanmar closes.',
  ]
sources:
  - id: source-fao
    title: Crop Calendar by country, crop and activity
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-24'
    url: https://data.apps.fao.org/catalog/dataset/crop-calendar-by-country-crop-and-activity
    supports: Source calendar with sowing and harvest activities by crop and zone.
  - id: source-faohelp
    title: Crop Calendar and agroecological zones
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-24'
    url: https://www.fao.org/sustainable-development-goals-helpdesk/transform/article-detail/crop-calendar/en
    supports: Geographic scope and intended use of the FAO Crop Calendar.
  - id: source-held
    title: Regional calendar records, September 3, 2026 extract
    organization: AgricultureID
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-24'
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/91923fc40326464c81d87687a5ee02cf594c8191/data/calendars/fao.ts
    supports: 'Planting and harvest records for CHL003, CPV001, CPV005, GHA001, MAR002, MAR003, MMR001, MMR002, MMR006, NER002, NER003, NER004, NPL001, NPL002, PAK014, SOM001, TCD001, TCD002, TGO001, TGO004, TUN004. The date counts and comparisons are AgricultureID calculations.'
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
      'global-crop-supply-concentration-explorer',
      'global-crop-supply-diversification-explorer',
      'global-crop-supply-resilience-explorer',
      'global-crop-supply-gap-explorer',
      'global-crop-supply-calendar',
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'cucumber-concentration-chad-pakistan-tunisia-cabo-verde',
      'watermelon-concentration-morocco-october-handover',
      'turnip-concentration-pakistan-nepal-niger-togo',
      'cabbage-concentration-myanmar-pakistan-ghana-somalia',
      'cucumber-calendar',
      'watermelon-calendar',
      'turnip-calendar',
      'cabbage-calendar',
    ]
---

## Two days on the same calendar

For a field team following watermelon, October 31 offers two locations. Morocco is on the last day of a harvest that opened May 1. Cabo Verde is on the first day of a harvest that closes December 30. On November 1 the choice narrows to Cabo Verde alone. Chile joins on November 15.

For turnip, moving the visit one day later expands the choice. Nepal returns on November 1, just as Niger finishes. Pakistan and Togo are both active. This is the one day when all four countries coincide.

| Crop       | October 31               | November 1 | Days with one country all year | Index |
| ---------- | ------------------------ | ---------- | -----------------------------: | ----: |
| Watermelon | Morocco and Cabo Verde   | Cabo Verde |                            271 | 3,512 |
| Turnip     | Niger, Pakistan and Togo | All four   |                             91 | 2,965 |
| Cabbage    | Myanmar                  | None       |                            174 | 3,304 |
| Cucumber   | None                     | Chad       |                            259 | 3,506 |

The cabbage gap runs through November 9. Ghana opens on the 10th and stays through January 10. Somalia adds a separate June and July interval, too early to affect the October handover. In cucumber the break begins October 21 after Cabo Verde closes. Chad opens November 1 and covers the next 181 days alone.

## Similar scores, different choices

Just six points separate the annual concentration scores of cucumber and watermelon. Watermelon has a harvest on all 365 dates. Cucumber has 350. For the other 15 days, including October 31, the index allocates nothing.

Even within cucumber, two similar shares conceal different options. Tunisia covers 91 dates alongside Pakistan. Cabo Verde covers 46 on its own. Dividing shared days equally gives Tunisia 45.5 days and Cabo Verde 46. Only one of these countries lengthens the calendar.

## Check the boundary yourself

Open the linked crop comparisons and follow each selection into the concentration explorer. In the daily export, inspect October 31 and November 1 together. Local FAO seasonal records count on both their first and last dates. Multiple zones in one country count once a day. We use 365 recurring dates and exclude individual full-year windows.

The annual index adds the squares of the countries’ percentage shares of covered dates. A visit depends on a particular date, so confirm the local season with the grower before booking.

## Further reading

- [How two 70% harvest shares leave different gaps](/journal/data/potato-and-cassava-same-share-different-gaps)
- [Which vegetable dates survive any two country losses?](/journal/data/vegetable-harvests-when-two-origins-drop-out)
- [How much of a full cucumber or watermelon calendar survives?](/journal/data/vegetables-how-much-of-a-full-year-survives)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
