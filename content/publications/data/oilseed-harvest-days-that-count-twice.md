---
slug: 'oilseed-harvest-days-that-count-twice'
title: 'How much extra harvest time does an oilseed origin add?'
subtitle: 'Four comparisons show when a long harvest adds surprisingly few dates'
description: 'Calculate the extra days supplied by a third oilseed origin. Separate repeated windows from additional sunflower, soybean, sesame and groundnut harvest dates.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '00:59:31'
authors: ['agricultureid-data']
tags: ['Oilseeds', 'Sunflower', 'Soybean', 'Groundnut']
geographies:
  [
    'Mali',
    'Tunisia',
    'Tanzania',
    'Morocco',
    'Sierra Leone',
    'Equatorial Guinea',
    'Sri Lanka',
    'Nepal',
    'Togo',
    'Kyrgyzstan',
    'Bangladesh',
  ]
summary: 'Bangladesh adds 61 groundnut harvest dates to Kyrgyzstan and Sierra Leone. One of its two zones contributes no extra time. A sunflower example shows how two overlapping records can cover a whole year.'
keyPoints:
  [
    'Two Tanzanian sunflower records jointly cover every day.',
    'The two Equatorial Guinea soybean records add the same 120 dates.',
    'May 1 through 19 remains open in the groundnut example.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/1a708523aaceae89e9f10d9448d6dc12d260c77c/data/calendars/fao.ts
    supports: 'Planting and harvest records for BGD019, BGD021, GNQ001, GNQ002, KGZ001, LKA001, LKA002, MAR001, MLI004, NPL001, SLE001, SLE006, TGO001, TGO002, TUN001, TUN002, TZA001, TZA003. The date counts and comparisons are AgricultureID calculations.'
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
      'global-crop-supply-gap-explorer',
      'global-crop-supply-calendar',
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'sunflower-mali-tunisia-tanzania',
      'soybean-morocco-sierra-leone-equatorial-guinea',
      'sesame-sri-lanka-nepal-togo',
      'groundnut-kyrgyzstan-sierra-leone-bangladesh',
      'sunflower-calendar',
      'soybean-calendar',
      'sesame-calendar',
      'groundnut-calendar',
    ]
---

## A month that adds no new dates

The March 10 to April 10 groundnut harvest in Bangladesh’s BGD019 looks useful on a list of potential origins. It gives a buyer another zone to investigate in March. Yet every day of that period is already inside the long SLE006 window in Sierra Leone.

The other Bangladesh entry, BGD021, starts May 20 and ends July 20. Only its last date overlaps the start in Kyrgyzstan. This second record accounts for all 61 new days in the combined calendar.

| Crop      | First pair                  | Third origin      | Days newly covered | Dates still open |
| --------- | --------------------------- | ----------------- | -----------------: | ---------------: |
| Groundnut | Kyrgyzstan and Sierra Leone | Bangladesh        |                 61 |               19 |
| Soybean   | Morocco and Sierra Leone    | Equatorial Guinea |                120 |               31 |
| Sesame    | Sri Lanka and Nepal         | Togo              |                117 |              132 |
| Sunflower | Mali and Tunisia            | Tanzania          |                257 |                0 |

## Two ways for records to overlap

For soybean, the two Equatorial Guinea zones give identical February to May windows. A second zone increases the number of local records a buyer can check, while the combined duration stays at 120 days. Both close one day before Morocco’s June opening. The remaining gap is all of August.

In Togo, the two sesame windows meet on October 30. Nepal already covers that date. After removing coverage already present in the starting pair, the extra dates fall into two blocks. July 21 to September 30 contributes 72 days and November 16 to December 30 contributes 45.

## When the year fills up

The sunflower calculation starts with 108 distinct dates in Mali and Tunisia. Tanzania’s longer window, April 1 to March 10, leaves a 21-day break in March. The second Tanzanian zone spans that entire break. No single record needs to last a year for the combination to reach 365 days.

These calculations use local FAO harvest periods and omit individual full-year entries. Count each date once per origin before comparing countries. To assess a crushing schedule, check seed volumes, delivery times and processor specifications separately. Two harvests on the same day could still produce very different delivery options.

## Further reading

- [Which grain harvest gaps survive a third origin?](/journal/data/grain-calendar-gaps-after-a-third-origin)
- [Compare vegetable dates at the scale of a single week](/journal/data/vegetable-harvest-gaps-for-a-buying-week)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
