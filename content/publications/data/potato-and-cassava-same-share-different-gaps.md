---
slug: 'potato-and-cassava-same-share-different-gaps'
title: 'How two 70% harvest shares leave different gaps'
subtitle: 'Eritrea and Sierra Leone lead two full-year calendars with very different breaks'
description: 'Compare potato, cassava, garlic and onion harvest calendars. See why two leading countries with 70% shares leave gaps that differ by 31 days.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '16:06:33'
authors: ['agricultureid-data']
tags: ['Potato', 'Cassava', 'Onion', 'Garlic', 'Harvest concentration']
geographies:
  [
    'Cabo Verde',
    'Equatorial Guinea',
    'Sierra Leone',
    'Chad',
    'Eritrea',
    'Mauritania',
    'Malawi',
    'Bolivia',
    'Ecuador',
    'Ethiopia',
    'Mauritius',
    'Pakistan',
  ]
summary: 'Both potato and cassava have year-round coverage in the selected groups. Removing the largest origin leaves one long gap in potato and two separate intervals in cassava.'
keyPoints:
  [
    'Eritrea covers 214 potato dates alone, all in one stretch.',
    'Sierra Leone covers 183 cassava dates alone in two intervals.',
    'Chad edges Ecuador by half a weighted day in garlic.',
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
    supports: 'Planting and harvest records for BOL001, BOL002, CPV005, ECU002, ERI001, ERI005, ETH003, ETH004, GNQ001, GNQ002, MRT002, MRT004, MUS001, MUS002, MWI001, MWI002, MWI003, PAK003, SLE001, SLE002, SLE003, TCD001, TCD002. The date counts and comparisons are AgricultureID calculations.'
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
      'cassava-concentration-sierra-leone-and-chad',
      'potato-concentration-eritrea-and-chad',
      'onion-concentration-ethiopia-ecuador-bolivia-malawi',
      'garlic-concentration-chad-ecuador-mauritius-pakistan',
      'cassava-calendar',
      'potato-calendar',
      'onion-calendar',
      'garlic-calendar',
    ]
---

## The first day that goes missing

On May 1, every potato harvest in this group except Eritrea’s has closed. Mauritania finishes April 30. Malawi finishes April 15 and Chad will next open December 1. Anyone who leaves out Eritrea loses seven complete months, 214 days in a row.

Take Sierra Leone out of the cassava group. The first loss in June lasts just two weeks. Chad opens June 15 and stays through August 15. The next break starts August 16 and continues through January 31. Equatorial Guinea brings the calendar back on February 1.

Those two breaks add to 183 days. Yet both leading countries receive the same share to one decimal place.

## Why the rounded percentages agree

| Crop    | Dates covered | Leading country | Share | Dates lost without it | Index |
| ------- | ------------: | --------------- | ----: | --------------------: | ----: |
| Potato  |           365 | Eritrea         | 70.0% |                   214 | 5,313 |
| Cassava |           365 | Sierra Leone    | 70.0% |                   183 | 5,220 |
| Onion   |           343 | Ethiopia        | 33.1% |                   102 | 2,722 |
| Garlic  |           335 | Chad            | 36.3% |                    92 | 3,045 |

Every covered date gets one unit. If three countries share a harvest day each receives one third. Sierra Leone has more opportunities than Eritrea to accumulate fractions. Its harvest overlaps Chad on both sides of July. It also overlaps Equatorial Guinea and Cabo Verde early in the year. Those fractions close the entire 31-day difference in exclusive coverage. Each leading country receives exactly 255⅔ days out of 365 before rounding.

## A half-day difference in garlic

Chad and Ecuador each have a substantial garlic season. Chad shares 59 days with Ecuador in February and March. Ecuador gives up half of a further 61 dates to Pakistan in May and June. The totals come to 121.5 for Chad and 121 for Ecuador.

Onion has a smaller leading share. Even the smallest contributor, Malawi, supplies 41 dates alone between August 15 and September 24. Removing it would leave a continuous break from July 31 through September 24.

The comparisons use local FAO seasonal windows, merged by country on a recurring 365-day calendar. The index adds squared percentage shares before rounding. For fieldwork, the missing intervals tell you when to look for an additional location. Neither the index nor a harvest date measures how much a farm will lift.

## Further reading

- [What happens to vegetable harvest coverage on October 31?](/journal/data/vegetables-and-the-october-handover)
- [Why do potatoes need two origins and cassava three?](/journal/data/potatoes-and-cassava-keeping-december-covered)
- [Why does a longer onion calendar still lose a week?](/journal/data/roots-and-bulbs-coverage-after-a-country-drops-out)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
