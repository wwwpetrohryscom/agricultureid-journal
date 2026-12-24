---
slug: 'oilseed-harvests-and-three-country-overlap'
title: 'How much of a full oilseed year has three harvest origins?'
subtitle: 'How two seasonal windows can span a year while leaving most dates dependent on one country'
description: 'Follow sunflower and groundnut harvests through the year, then compare the exact dates that have three origins in soybean and sesame.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '11:59:52'
authors: ['agricultureid-data']
tags: ['Sunflower', 'Groundnut', 'Soybean', 'Sesame', 'Harvest overlap']
geographies:
  [
    'Mali',
    'Malawi',
    'Sudan',
    'Tanzania',
    'Ecuador',
    'Kyrgyz Republic',
    'Liberia',
    'Sierra Leone',
    'Colombia',
    'Sri Lanka',
    'Nepal',
    'Togo',
    'Algeria',
    'Timor-Leste',
    'Tunisia',
  ]
summary: 'Combining local seasons gives Tanzania 365 sunflower dates. Only 63 dates in a four-country comparison still have an origin after every possible loss of two countries.'
keyPoints:
  [
    'Two Tanzanian zones close the March break in the sunflower year.',
    'July and late October account for all 48 groundnut days with three countries.',
    'Colombia is the only sesame origin in this group on December 31.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/e434da4ece7db549409bfd9b3705caeef7815e85/data/calendars/fao.ts
    supports: 'Planting and harvest records for COL001, DZA001, ECU001, KGZ002, LBR001, LBR002, LBR003, LKA001, LKA002, MLI004, MWI001, MWI002, NPL001, SDN002, SLE001, TGO001, TGO002, TLS002, TLS003, TLS005, TUN004, TZA001, TZA003. The date counts and comparisons are AgricultureID calculations.'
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
      'global-crop-supply-diversification-explorer',
      'global-crop-supply-resilience-explorer',
      'global-crop-supply-gap-explorer',
      'global-crop-supply-calendar',
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'sunflower-tanzania-and-three-overlaps',
      'soybean-ecuador-liberia-and-short-windows',
      'sesame-december-colombia-and-togo',
      'groundnut-timor-leste-and-three-seasonal-origins',
      'sunflower-calendar',
      'soybean-calendar',
      'sesame-calendar',
      'groundnut-calendar',
    ]
---

## Where March goes in the sunflower records

A filter that excludes full-year records can still return a 365-day harvest calendar. Look at Tanzania. One sunflower window runs from April 1 to March 10 across New Year. The second runs from February 1 to June 10. The second covers the 21 March dates missed by the first. Neither row spans the whole year.

Now imagine the same calendar with Tanzania and one other country unavailable. Mali and Sudan together retain 138 dates. Malawi and Sudan keep 169. The count depends on which two countries remain. A planner with a fixed date can ask a harder question. Which dates survive **every** possible choice of two countries to remove?

## Count countries on the same day

| Oilseed   | Days in the group | Fewest days left after two losses | Dates that survive all six tests |
| --------- | ----------------: | --------------------------------: | -------------------------------: |
| Sunflower |               365 |                               138 |                               63 |
| Groundnut |               365 |                                72 |                               48 |
| Soybean   |               258 |                               159 |                               78 |
| Sesame    |               234 |                               116 |                               35 |

A sunflower date needs three countries in harvest to pass that test. Mali, Sudan and Tanzania coincide from October 1 to November 15 and again from December 15 to 31. The intervals add up to 63 days. Malawi’s two local zones repeat the same April and May dates. They give one country a presence on those days.

For groundnuts, Timor-Leste has a continuous year when its seasonal zones are combined. Algeria and Tunisia join it for all of July. In the second half of October the additional origins are Algeria and Nepal. Their common period starts October 15, giving 17 days on top of July’s 31.

## When a short window matters

Kyrgyzstan’s six soybean days in July already fall inside Liberia’s season. The three-country dates come elsewhere, when Ecuador, Liberia and Sierra Leone coincide. Those dates total 78, more than for either of the two oilseeds with a full calendar.

Sesame has a useful counterexample. Sri Lanka and Togo cover 233 dates together. Colombia adds one more, December 31. A single exclusive date can matter for a fixed visit even if a different origin supplies weeks of additional overlap.

The table uses local FAO windows in four selected countries per crop. Both endpoints count once in a recurring 365-day year. The last column is the intersection of the six remaining calendars. This exercise examines simultaneous harvest timing. It provides no information about production volumes, the likelihood of an interruption or the independence of weather risks.

## Further reading

- [Why a lower oilseed concentration score can hide a shorter year](/journal/data/oilseeds-and-the-cost-of-a-lower-index)
- [Which vegetable dates survive any two country losses?](/journal/data/vegetable-harvests-when-two-origins-drop-out)

- [Which grain harvest needs four countries to keep every date?](/journal/data/grain-harvests-and-the-last-day-in-may)
- [Can a six-day difference hide two lost months of groundnuts?](/journal/data/oilseeds-when-annual-totals-hide-lost-weeks)
- [How much extra harvest time does an oilseed origin add?](/journal/data/oilseed-harvest-days-that-count-twice)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
