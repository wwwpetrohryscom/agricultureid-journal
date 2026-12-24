---
slug: 'vegetable-harvest-gaps-for-a-buying-week'
title: 'Which weeks disappear in a monthly vegetable calendar?'
subtitle: 'A monthly mark can conceal an uncovered week at either end of the month'
description: 'Locate short gaps in cucumber, watermelon, turnip and cabbage harvests across three countries. Check exact dates before choosing a week for a field visit.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '00:59:29'
authors: ['agricultureid-data']
tags: ['Vegetables', 'Harvest windows', 'Watermelon', 'Cabbage']
geographies:
  [
    'Cabo Verde',
    'Chad',
    'Pakistan',
    'Nepal',
    'Morocco',
    'Tunisia',
    'Togo',
    'Somalia',
    'Myanmar',
  ]
summary: 'The combined cucumber records include harvests in every month. They still leave the first four days of September and the final eleven days of October uncovered. Three other vegetables show how the position of a break changes a buying week.'
keyPoints:
  [
    'Cucumber coverage reaches 350 days while two gaps remain.',
    'The first half of April remains open for watermelon.',
    'Myanmar adds 92 days for cabbage, all from one zone.',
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
    supports: 'Planting and harvest records for CPV005, MAR002, MAR003, MMR001, MMR002, MMR006, NPL001, NPL002, PAK014, SOM001, TCD001, TCD002, TGO004, TUN004. The date counts and comparisons are AgricultureID calculations.'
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
      'cucumber-cabo-verde-chad-pakistan',
      'watermelon-nepal-chad-morocco',
      'turnip-nepal-tunisia-togo',
      'cabbage-pakistan-somalia-myanmar',
      'cucumber-calendar',
      'watermelon-calendar',
      'turnip-calendar',
      'cabbage-calendar',
    ]
---

## Try the first week of September

A buyer checking cucumbers from Cabo Verde, Chad and Pakistan can find a seasonal harvest entry in each of the twelve months. A visit from September 1 to 7 would line up with only three recorded days. Pakistan’s PAK014 closes August 31 and Cabo Verde’s CPV005 opens September 5.

The same issue appears at the other end of October. The Cabo Verde entry closes on the 20th. The earlier of the two seasonal Chad entries opens November 1. A visit from October 24 through 30 falls wholly inside that break.

| Vegetable  | Starting pair        | Added origin | New days | Days still open |
| ---------- | -------------------- | ------------ | -------: | --------------: |
| Cucumber   | Cabo Verde and Chad  | Pakistan     |      123 |              15 |
| Watermelon | Nepal and Chad       | Morocco      |      169 |              14 |
| Turnip     | Nepal and Tunisia    | Togo         |      123 |              61 |
| Cabbage    | Pakistan and Somalia | Myanmar      |       92 |              91 |

## One day changes the comparison

The watermelon calendar has one fewer uncovered date than cucumber. All fourteen fall together at the start of April. The first day that Nepal’s Terai record can support is April 15. The Moroccan entries start May 1, so neither changes that opening.

For turnip, Togo supplies June through November. The Nepalese hill record already covers September, and both Nepal and Tunisia supply November dates. That leaves June through August and October as the two gains. A visit in May would still fall outside the combined calendar.

## Check the second half of July

For cabbage the Somalia record ends July 20. Myanmar’s MMR006 opens August 1. The July 21 to 31 break is easy to overlook because the calendar shows a July harvest. Myanmar also has two January through March records, but Pakistan already covers those dates.

These examples omit individual year-round records and count each date once across the selected zones. A visitor can use the gap explorer to identify dates for follow-up and then ask a grower which local field and harvest round are relevant. The calendar cannot determine picking intensity or the volume available to ship.

## Further reading

- [Where do cassava, potato, onion and garlic harvests leave a break?](/journal/data/roots-and-bulbs-between-harvest-windows)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
