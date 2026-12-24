---
slug: 'oilseeds-and-the-cost-of-a-lower-index'
title: 'Why a lower oilseed concentration score can hide a shorter year'
subtitle: 'Removing Timor-Leste cuts the groundnut index almost in half and leaves 68 dates'
description: 'Compare four oilseed calendars. See how sunflower and groundnut reach 365 dates and why concentration can fall when an important harvest disappears.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '16:06:34'
authors: ['agricultureid-data']
tags: ['Groundnut', 'Sunflower', 'Sesame', 'Soybean', 'Harvest concentration']
geographies:
  [
    'Morocco',
    "Korea, Dem. People's Rep.",
    'Tunisia',
    'Tanzania',
    'Equatorial Guinea',
    'Mali',
    'Sierra Leone',
    'Eritrea',
    'Togo',
    'Kyrgyz Republic',
    'Timor-Leste',
  ]
summary: 'Removing Timor-Leste reduces the groundnut index by 3,807 points. To understand that improvement on paper, count how many harvest days disappear with it.'
keyPoints:
  [
    'Timor-Leste supplies the only groundnut harvest on 297 days.',
    'Morocco reduces sunflower concentration without adding a date.',
    'Equatorial Guinea earns a larger soybean share than Sierra Leone with a shorter season.',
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
    supports: 'Planting and harvest records for ERI003, GNQ001, GNQ002, KGZ001, MAR001, MAR002, MLI004, PRK001, SLE001, TGO001, TGO002, TLS002, TLS003, TLS005, TUN001, TUN002, TUN004, TZA001, TZA003. The date counts and comparisons are AgricultureID calculations.'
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
      'sunflower-concentration-tanzania-morocco-tunisia-korea',
      'soybean-concentration-equatorial-guinea-sierra-leone',
      'sesame-concentration-togo-tunisia-eritrea-korea',
      'groundnut-concentration-timor-leste-kyrgyzstan',
      'sunflower-calendar',
      'soybean-calendar',
      'sesame-calendar',
      'groundnut-calendar',
    ]
---

## Take away the largest share

A calendar covering every day of the year can shrink to 68 dates and still look more balanced. That happens in the groundnut group when we remove Timor-Leste. The concentration index falls from 8,174 to 4,367.

Trace what remains. Kyrgyzstan has a July 20 to August 15 harvest. Eritrea has September 20 to October 30. North Korea overlaps Eritrea for eleven days in October. Those two stretches leave a long break from October 31 into July and another from August 16 through September 19.

Timor-Leste covers both breaks. One local window runs from April 30 into the following March. Another runs from March 30 to May 30. Their union spans the year even when the calculation excludes individual records that run all year.

## Four tests using the same rule

| Oilseed   | Covered days | Leading country   | Share | Days left without it | Index before removal |
| --------- | -----------: | ----------------- | ----: | -------------------: | -------------------: |
| Sunflower |          365 | Tanzania          | 85.2% |                  103 |                7,398 |
| Soybean   |          334 | Equatorial Guinea | 35.9% |                  214 |                2,846 |
| Sesame    |          192 | Togo              | 80.6% |                   66 |                6,684 |
| Groundnut |          365 | Timor-Leste       | 90.2% |                   68 |                8,174 |

In sunflower, try removing Morocco instead of Tanzania. Both calendars still cover 365 dates. Morocco offers another location every day from May through July. Losing that option raises the index to 9,281. This is a useful comparison because the underlying set of dates stays fixed.

Sesame has a different starting point. Tunisia opens June 22 and Togo starts eight days later. The four countries together cover only 192 days. A high share for Togo describes a substantially shorter calendar than the high share for Tanzania.

## When a shorter window ranks first

In soybean, Sierra Leone has 153 dates. Mali shares 91 of them, leaving Sierra Leone with the equivalent of 107.5 days. Equatorial Guinea keeps all 120 days from February through May to itself. It leads even with 33 fewer raw dates.

We merged local FAO harvest windows within countries on a 365-day calendar, then divided each covered day equally among active countries. The index sums squared percentage shares. Its denominator changes whenever coverage changes. Always read it beside the covered days and check a separate production series for questions about tonnage.

## Further reading

- [Which country carries the most grain harvest dates?](/journal/data/grain-harvest-concentration-and-the-ninth-day)
- [How much of a full oilseed year has three harvest origins?](/journal/data/oilseed-harvests-and-three-country-overlap)
- [Can a six-day difference hide two lost months of groundnuts?](/journal/data/oilseeds-when-annual-totals-hide-lost-weeks)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
