---
slug: 'fresh-vegetables-two-origin-harvest-calendar'
title: 'When can a produce buyer compare two origins in the same week?'
subtitle: 'A six-day watermelon overlap is one day short of a full week'
description: 'Compare tomato, watermelon, cucumber and cabbage harvest dates across eight countries. Check which windows overlap and which leave a gap between origins.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '23:18:44'
authors: ['agricultureid-data']
tags: ['Fresh produce', 'Watermelon', 'Crop origins', 'Vegetable harvests']
geographies:
  [
    'Egypt',
    'Mauritania',
    'Togo',
    'Chad',
    'North Korea',
    'Cabo Verde',
    'Tanzania',
    'Nepal',
  ]
summary: 'For a buyer planning field visits, six shared harvest dates and a full week are different propositions. The watermelon records for Egypt and Mauritania illustrate the boundary. Three vegetable pairs test the same question.'
keyPoints:
  [
    'The selected watermelon harvests share June 10 to 15.',
    'Tomatoes in Togo and Chad have consecutive harvest dates at the end of November.',
    'Nepal’s third Terai cabbage entry extends the Tanzanian period by 30 days.',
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
    supports: 'Planting and harvest records for CPV005, EGY005, MRT001, NPL001, PRK001, TCD001, TGO002, TZA003. The date counts and comparisons are AgricultureID calculations.'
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
      'tomato-togo-chad',
      'watermelon-egypt-mauritania',
      'cucumber-north-korea-cabo-verde',
      'cabbage-tanzania-nepal',
      'tomato-calendar',
      'watermelon-calendar',
      'cucumber-calendar',
      'cabbage-calendar',
    ]
---

## Put two visits on the same calendar

For watermelon, Egypt’s EGY005 harvest covers February 1 through June 15 and Mauritania’s MRT001 covers June 10 through August 31. Their common period begins on June 10 and ends on June 15, with both endpoints included. A buyer looking for seven consecutive days when both are harvesting would come up one day short.

| Request    | Egyptian record | Mauritanian record |
| ---------- | --------------- | ------------------ |
| June 9–15  | 7 days          | 6 days             |
| June 10–15 | 6 days          | 6 days             |
| June 10–16 | 6 days          | 7 days             |

Extending the six-day period in either direction adds one day in just one origin. For a single inspection, June 12 fits both calendars. Current field observations would still be needed to confirm the visit.

## Separate a handover from a gap

The Togo tomato harvest in TGO002 ends November 30. The Chad entry begins December 1. Every date in the week from November 28 through December 4 is inside one of the two periods. None is inside both.

A second cucumber season in North Korea closes August 30. The Cabo Verde entry opens September 5. There are five dates in between, starting with the last day of August. Looking only at the names of the months conceals that break.

## Count the extra dates an origin adds

Tanzania’s TZA003 cabbage period runs from July 1 to November 15. Nepal’s third Terai record runs from November 15 to December 15. Of the 31 Nepalese dates, the first is already present in Tanzania. The extra coverage is therefore 30 days.

For a wider check, open the Global Crop Supply Calendar and select the two countries. Expand the contributing zones before calling a grower. Harvest dates cannot establish dispatch time, available tonnage or the temperature history of a particular consignment.

## Further reading

- [Can three potato seasons cover the turn of the year?](/journal/data/root-and-bulb-harvests-across-new-year)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
