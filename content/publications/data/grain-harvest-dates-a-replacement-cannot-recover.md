---
slug: 'grain-harvest-dates-a-replacement-cannot-recover'
title: 'Which grain harvest dates survive a change of origin?'
subtitle: 'The difference between replacing a harvest date and adding a different one'
description: 'Trace barley, bread wheat, rice and sorghum harvest dates through four country changes. Find the weeks a replacement covers and the intervals it misses.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '01:42:03'
authors: ['agricultureid-data']
tags: ['Barley', 'Rice', 'Sorghum', 'Bread wheat', 'Harvest timing']
geographies:
  [
    'Uganda',
    'Mauritania',
    'Ecuador',
    'Chile',
    'Mali',
    'Timor-Leste',
    'Malawi',
    'Egypt',
    'Madagascar',
    'Bolivia',
    'Liberia',
  ]
summary: 'An alternative barley calendar covers 92 more dates than the two countries left after Uganda leaves. Only 45 of those dates restore part of the original schedule. Timing explains the difference.'
keyPoints:
  [
    'Chile restores the final 45 dates lost with Uganda in the barley example.',
    'Two Mauritanian rice periods recover different parts of the Ecuador calendar.',
    'May 31 was already outside the starting sorghum calendar.',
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
    supports: 'Planting and harvest records for BOL003, CHL003, CHL004, ECU001, ECU002, EGY007, LBR002, LBR004, MDG010, MLI002, MLI005, MRT002, MRT003, MWI001, MWI003, TLS003, UGA010. The date counts and comparisons are AgricultureID calculations.'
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
      'barley-replacing-uganda-with-chile',
      'wheat-replacing-uganda-with-malawi',
      'rice-replacing-ecuador-with-mauritania',
      'sorghum-replacing-madagascar-with-malawi',
      'barley-calendar',
      'wheat-calendar',
      'rice-calendar',
      'sorghum-calendar',
    ]
---

## A November visit and an August visit

A visitor who had planned to see barley harvesting in Uganda on November 10 can find that date in the Chilean records. A visitor booked for August 10 cannot. Counting how many months Chile harvests barley would give both visitors the same answer.

Start with Uganda, Ecuador and Mauritania. At least one of their recorded barley harvests falls on 303 different dates. Ecuador overlaps the first part of Uganda’s season until July 31. Once Uganda is removed, the group loses August 1 through December 15. The other two countries retain 166 days.

Chile brings the count to 258. Of the 92 dates it contributes, 45 restore the end of the lost interval. The remaining 47 run from December 16 through January 31. They offer a new time to visit if the original trip can move.

## Where the other grains differ

| Grain       | Country removed | Dates lost | Alternative | Recovered | Other dates gained |
| ----------- | --------------- | ---------: | ----------- | --------: | -----------------: |
| Barley      | Uganda          |        137 | Chile       |        45 |                 47 |
| Bread wheat | Uganda          |        179 | Malawi      |        86 |                  0 |
| Rice        | Ecuador         |        170 | Mauritania  |        62 |                 36 |
| Sorghum     | Madagascar      |        136 | Malawi      |        66 |                  0 |

For bread wheat the other two countries are Mali and Timor-Leste. Their last spring date is April 30. The Uganda interval starts on June 30, so May and most of June were already absent. Malawi’s July 22 opening recovers the middle of the lost season. The 22 dates from June 30 through July 21 are a new exposure.

Rice requires two separate checks. Egypt and Chile retain the edges of Ecuador’s May to August window. Mauritania restores June 20 through July 10 inside it. In the second season, Mauritania also restores November 15 to December 25. An October opening contributes extra dates before that second recovery begins.

## Check the date on either side

Madagascar closes on May 30 in the sorghum records. Bolivia resumes June 1. Liberia covers September through November. May 31 was already open, so the loss attributed to Madagascar has to stop on May 30 even if a field visit could cover both dates.

These calculations use local FAO harvest windows with both endpoints included. A country counts once per day across its zones. The comparison follows the same 365 recurring dates through each change and excludes individual whole-year records. A reader planning a visit still needs to confirm current field conditions with the grower.

## Further reading

- [Which grain harvest needs four countries to keep every date?](/journal/data/grain-harvests-and-the-last-day-in-may)
- [Compare the weeks lost in vegetable calendars](/journal/data/vegetables-how-much-of-a-full-year-survives)
- [Can a six-day difference hide two lost months of groundnuts?](/journal/data/oilseeds-when-annual-totals-hide-lost-weeks)
- [Which grain harvest gaps survive a third origin?](/journal/data/grain-calendar-gaps-after-a-third-origin)
- [How long is the gap between two grain harvests?](/journal/data/grain-harvests-between-origins)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
