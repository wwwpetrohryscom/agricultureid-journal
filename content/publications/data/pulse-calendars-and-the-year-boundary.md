---
slug: 'pulse-calendars-and-the-year-boundary'
title: 'When does a December harvest continue into January?'
subtitle: 'A 48-day pigeon pea overlap crosses the edge of a calendar'
description: 'Follow pigeon pea from December into January, check a four-day mung bean overlap and distinguish a genuine break from a change of calendar year.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '20:07:37'
authors: ['agricultureid-data']
tags: ['Pigeon pea', 'Pulses', 'Seasonality', 'Harvest dates']
geographies:
  [
    'Cabo Verde',
    'Myanmar',
    'Sri Lanka',
    'Pakistan',
    'Bangladesh',
    'Algeria',
    'Chile',
    'Djibouti',
  ]
summary: 'Two pigeon pea seasons in Cabo Verde and Myanmar share one stretch that appears on opposite edges of a January-to-December chart. Counting from the opening date exposes the difference between a continuous interval and two separate harvests.'
keyPoints:
  [
    'December 15 to January 31 contains 48 dates in a recurring calendar.',
    'A January match for mung bean amounts to four days in the selected zones.',
    'Sequential faba bean harvests can have a break even when planting periods coincide.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/08b0f6b24b2a86cde87f2f749576c25eae492c3c/data/calendars/fao.ts
    supports: 'Planting and harvest records for BGD009, CHL002, CIV004, CMR001, CMR002, COL003, CPV001, CPV004, DJI001, DZA001, KEN013, LKA001, MMR001, MMR002, PAK001, PRK001. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'faba-bean-bangladesh-colombia-chile-algeria',
      'cowpea-mung-bean-october-january',
      'pigeon-pea-clover-winter-overlap',
      'sweet-potato-bangladesh-djibouti-cameroon',
      'faba-bean-calendar',
      'cowpea-calendar',
      'mung-bean-calendar',
      'pigeon-pea-calendar',
      'berseem-clover-calendar',
      'alfalfa-calendar',
      'sweet-potato-calendar',
    ]
---

A January-to-December chart puts neighbouring dates at opposite ends of the page. That matters for pigeon pea in the arid lowlands of Cabo Verde and the Central Dry Zone in Myanmar. Both entries colour January and December. It would be easy to count two separate opportunities to collect a crop.

## Start with the later opening

Myanmar’s MMR002 period begins December 1 and ends January 31. The CPV001 entry for Cabo Verde begins December 15 and extends through February 28. Place the December dates first, followed by the January dates.

| Portion of the shared period | Inclusive dates |
| ---------------------------- | --------------: |
| December 15 through 31       |              17 |
| January 1 through 31         |              31 |
| Continuous interval          |              48 |

A pause would require a missing date at the boundary. Both calendars include December 31 and January 1. The underlying records describe recurring local periods, so this exercise gives no evidence about the progress of a particular year's crop.

## Ask what January means for each crop

The Myanmar mung bean entry for MMR001 closes January 31. In the dry zone of Sri Lanka, the first green gram harvest begins January 28. Both appear in the January column, but the common portion lasts just four days.

A longer background season can also obscure a short one. Central Punjab’s berseem clover harvest runs from December through May and contains the two pigeon pea periods in full. When it meets the western lowland alfalfa window in North Korea, only May 20 to 31 remains. Those twelve dates describe overlapping work in different regions. A feed plan would need local forage quality and yield data as well.

## Find the gaps explicitly

In Bangladesh’s Old Brahmaputra Floodplain the faba bean window ends April 15. The first littoral record in Algeria opens May 1. April 16 through 30 are uncovered even though the planting windows share 46 days. At the next handover, Algeria finishes July 31 and the Chilean arid zone begins August 1. Here there is neither an uncovered day nor an overlap.

Another boundary occurs within February. Sweet potato in the same Bangladesh zone starts on February 28 and continues to March 25. Djibouti’s coastal record covers the whole interval. In the 365-day convention used here only one of those 26 dates lies in February.

Read December next to January whenever a bar touches both margins. Then test the two boundary dates and the days immediately on either side. That distinguishes a continuous harvest from a short gap or a single shared day.

## Further reading

- [How many harvest days can a single month hide?](/journal/data/vegetable-harvests-within-a-month)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
