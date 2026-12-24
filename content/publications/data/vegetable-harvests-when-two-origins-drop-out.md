---
slug: 'vegetable-harvests-when-two-origins-drop-out'
title: 'Which vegetable dates survive any two country losses?'
subtitle: 'What a short overlap in May tells us about cucumber and watermelon calendars'
description: 'Test every pair of country losses for cucumber, watermelon, turnip and cabbage. Find the dates that keep at least one recorded harvest in every case.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '11:59:50'
authors: ['agricultureid-data']
tags: ['Cucumber', 'Watermelon', 'Turnip', 'Cabbage', 'Seasonal coverage']
geographies:
  [
    'Morocco',
    'Pakistan',
    'Chad',
    'Tunisia',
    'Mauritius',
    'Niger',
    'Togo',
    'Myanmar',
    'Somalia, Fed. Rep.',
  ]
summary: 'Cucumber and watermelon both reach 365 days in the selected groups. The dates that survive every pair of exclusions total 60 for cucumber and 92 for watermelon.'
keyPoints:
  [
    'Either Pakistan or Tunisia closes the cucumber gap in May.',
    'Only Mauritius covers April in the watermelon comparison.',
    'Four different turnip pairs preserve the same 304 days.',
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
    supports: 'Planting and harvest records for MAR001, MAR002, MAR003, MMR001, MMR002, MMR006, MUS001, MUS002, NER002, NER003, NER004, PAK014, SOM001, TCD001, TCD002, TGO004, TUN004. The date counts and comparisons are AgricultureID calculations.'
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
      'cucumber-may-pakistan-tunisia',
      'watermelon-april-mauritius-chad',
      'turnip-four-pairs-niger-pakistan-togo-tunisia',
      'cabbage-somalia-june-july',
      'cucumber-calendar',
      'watermelon-calendar',
      'turnip-calendar',
      'cabbage-calendar',
    ]
---

## A May date with two alternatives

Chad’s cucumber season closes on April 30 and Morocco’s opens on June 1. Pakistan and Tunisia both start on May 1. Add either country to Chad and Morocco and the entire month is covered. Remove both at the same time and all 31 dates disappear.

Advance the visit to June 1. Now Morocco joins Pakistan and Tunisia. Even if two of the three are unavailable, one country still has a harvest window. This continues through July 30, the end of the Tunisian season. A one-day move to July 31 changes the result again.

## Six tests for each vegetable

| Vegetable  | All dates represented | Dates with at least three countries | Shortest remaining pair | Longest remaining pair |
| ---------- | --------------------: | ----------------------------------: | ----------------------: | ---------------------: |
| Cucumber   |                   365 |                                  60 |                     123 |                    334 |
| Watermelon |                   365 |                                  92 |                     184 |                    335 |
| Turnip     |                   304 |                                  61 |                     182 |                    304 |
| Cabbage    |                   274 |                                  59 |                     120 |                    243 |

For watermelon the three-country interval starts a month earlier. Morocco, Mauritius and Pakistan all have harvests from May through July. Mauritius is the only member of this group with an April harvest. Chad closes on March 31, so removing Mauritius alone costs April even if the remaining months are well represented.

## Four ways to keep the same turnip dates

Niger and Togo each reach from June into November. Pakistan and Tunisia each cover November through March. Take one country from each of these two groups. All four combinations keep every date in the June to March calendar. The difference between October and November matters if the requirement is a choice of several origins on a particular date. November 1 is the one date all four countries share.

Cabbage has the opposite pattern. Its strongest pair is Myanmar with Pakistan, covering 243 dates. Somalia adds June 20 through July 20, a separate interval of 31 days. Tunisia supplies overlap in the first part of the year. Its contribution keeps February and March covered even if Myanmar and Pakistan both leave.

To reproduce the table, combine the local FAO seasonal windows for each country and remove each possible country pair in turn. Use a recurring 365-day year with both endpoints included. A date shared by three or more countries survives all six tests. A country with several zones still counts once. These comparisons describe harvest timing and cannot establish how much produce will reach a particular market.

## Further reading

- [What happens to vegetable harvest coverage on October 31?](/journal/data/vegetables-and-the-october-handover)

- [Why do potatoes need two origins and cassava three?](/journal/data/potatoes-and-cassava-keeping-december-covered)
- [How much of a full cucumber or watermelon calendar survives?](/journal/data/vegetables-how-much-of-a-full-year-survives)
- [Which weeks disappear in a monthly vegetable calendar?](/journal/data/vegetable-harvest-gaps-for-a-buying-week)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
