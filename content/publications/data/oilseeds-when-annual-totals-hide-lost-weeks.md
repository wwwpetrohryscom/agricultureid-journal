---
slug: 'oilseeds-when-annual-totals-hide-lost-weeks'
title: 'Can a six-day difference hide two lost months of groundnuts?'
subtitle: 'An oilseed calendar can move nearly all its lost time to other parts of the year'
description: 'Compare four oilseed harvest calendars after a country is removed. See why the groundnut total changes by six days while June and July lose all coverage.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '01:42:02'
authors: ['agricultureid-data']
tags: ['Groundnuts', 'Soybean', 'Sunflower', 'Sesame', 'Calendar overlap']
geographies:
  [
    'Colombia',
    'Malawi',
    'Eritrea',
    'Sierra Leone',
    'Ecuador',
    'Equatorial Guinea',
    'Morocco',
    'Mali',
    'Togo',
    'Somalia',
    'Jordan',
    'Ethiopia',
    'Sudan',
    'Tanzania',
  ]
summary: 'Replacing Colombia with Sierra Leone leaves 288 of 365 dates covered in a groundnut example, close to the original 294. A look at June and July shows why a buyer might reach a different conclusion.'
keyPoints:
  [
    'The groundnut calendar loses 61 original dates and gains 55 different ones.',
    'Mali leaves a December and January gap in the soybean example.',
    'Two Tanzanian zones jointly cover a full sunflower year.',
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
    supports: 'Planting and harvest records for COL003, ECU001, ERI003, ETH004, ETH006, GNQ001, GNQ002, JOR004, MAR001, MLI004, MWI001, MWI002, SDN002, SLE001, SLE006, SOM003, TGO001, TGO002, TZA001, TZA003. The date counts and comparisons are AgricultureID calculations.'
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
      'sunflower-replacing-ethiopia-with-tanzania',
      'soybean-replacing-ecuador-with-mali',
      'sesame-replacing-togo-with-morocco',
      'groundnut-replacing-colombia-with-sierra-leone',
      'sunflower-calendar',
      'soybean-calendar',
      'sesame-calendar',
      'groundnut-calendar',
    ]
---

## The 294-day and 288-day calendars

For a groundnut buyer with a fixed June inspection, the six-day difference between these annual totals is misleading. One combination lists a harvest on every June date. The other has no June or July dates at all.

The first group combines Colombia, Malawi and Eritrea. Removing Colombia takes away 168 dates the other two do not cover. Sierra Leone restores 107, including December 1 to February 14 and all of August. The missing 61 dates are exactly June and July.

Where do the other 55 days come from? Five are between March 31 and April 4. Nineteen fall in early September. Another 31 run from October 31 through November 30. Together those three periods almost cancel the loss in the annual total.

## Four changes with different outcomes

| Oilseed   | Removed  | Lost | Replacement  | Restored | Still lost |
| --------- | -------- | ---: | ------------ | -------: | ---------: |
| Groundnut | Colombia |  168 | Sierra Leone |      107 |         61 |
| Soybean   | Ecuador  |  139 | Mali         |       77 |         62 |
| Sesame    | Togo     |  157 | Morocco      |       61 |         96 |
| Sunflower | Ethiopia |   97 | Tanzania     |       97 |          0 |

The soybean case also loses two complete months. Equatorial Guinea and Morocco stay in the group. Mali begins on September 1, two weeks ahead of the Ecuador record, but stops on November 30. The next date in Equatorial Guinea is February 1. For a January visit the early opening offers no help.

With sesame, Somalia and Jordan retain the ends of the interval covered by Togo. Morocco restores August and September in the middle. The result leaves two stretches to investigate independently, July 16–31 and October 1 through December 19.

## A year assembled from shorter records

Sunflower gives the opposite result. Tanzania covers the 97 dates previously supplied only by Ethiopia alongside Sudan and Mali. The longer Tanzanian season runs from April 1 to March 10 across New Year. The second runs from February 1 to June 10, covering the March break in the first.

The calculation excludes individual full-year entries, including one in the Colombian groundnut data. Two shorter periods in different zones can still combine to cover every date. Anyone assessing the sunflower result should check both zones and the practical distance between them. The 365-day calculation assigns equal weight to each calendar date and contains no estimate of crop quantity.

## Further reading

- [How much of a full oilseed year has three harvest origins?](/journal/data/oilseed-harvests-and-three-country-overlap)
- [Check a second case where annual totals hide a gap](/journal/data/vegetables-how-much-of-a-full-year-survives)
- [Which grain harvest dates survive a change of origin?](/journal/data/grain-harvest-dates-a-replacement-cannot-recover)
- [How much extra harvest time does an oilseed origin add?](/journal/data/oilseed-harvest-days-that-count-twice)
- [How many harvest days do four sunflower zones cover?](/journal/data/oilseed-harvests-counting-days-once)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
