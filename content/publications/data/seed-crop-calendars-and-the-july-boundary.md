---
slug: 'seed-crop-calendars-and-the-july-boundary'
title: 'When a shared planting season leads to separate harvests'
subtitle: 'Three ways to read a calendar for castor bean, rye and sesame'
description: 'Follow castor bean, rye and sesame calendars across countries. See why consecutive harvests, separate May windows and shared planting dates give different answers.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '19:28:18'
authors: ['agricultureid-data']
tags: ['Castor bean', 'Rye', 'Sesame', 'Planting dates']
geographies:
  [
    'Morocco',
    'Pakistan',
    'Zambia',
    'Zimbabwe',
    'Egypt',
    'Chile',
    'Kyrgyzstan',
    'Nepal',
    'Ethiopia',
    'Sudan',
  ]
summary: 'Two castor bean calendars share all 61 planting dates and no harvest dates. Rye and sesame illustrate two other ways in which national month labels can mislead.'
keyPoints:
  [
    'The Moroccan castor harvest starts the day after the Central Punjab window closes.',
    'Two rye records each overlap Egypt but miss each other.',
    'The sesame overlap depends on which October opening is used.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/46c8641ce3198ea429e09c5e3f4315524c42f9b5/data/calendars/fao.ts
    supports: 'Planting and harvest records for CHL003, EGY001, ETH002, KGZ001, MAR001, MAR002, NPL001, PAK001, PAK012, SDN001, ZMB001, ZWE002. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'sesame-nepal-pakistan-ethiopia-sudan',
      'castor-bean-morocco-pakistan-zambia',
      'rye-egypt-morocco-chile-kyrgyzstan',
      'sesame-calendar',
      'castor-bean-calendar',
      'rye-calendar',
    ]
---

March 1 through April 30 appears twice in a comparison of castor bean in Morocco and Pakistan. Those 61 shared planting dates might suggest a rush of seed arriving at processors at the same time. The harvest columns give a different picture.

## The July boundary

Central Punjab lists June and July for harvest. Morocco’s MAR001 zone lists August and September. July 31 and August 1 are consecutive dates. There is no uncovered date between them and no date appears in both periods.

| Castor bean record        | Planting            | Harvest                   |
| ------------------------- | ------------------- | ------------------------- |
| Pakistan, Central Punjab  | March 1 to April 30 | June 1 to July 31         |
| Morocco, MAR001           | March 1 to April 30 | August 1 to September 30  |
| Pakistan, Northern Punjab | July 1 to August 31 | November 1 to December 31 |

A processor considering an October intake would need additional evidence. Even the later Pakistan record opens in November. The dates concern harvest at origin. Stored seed could still arrive in October and an August harvest could reach a buyer much later.

## A reference country can conceal a gap

The Egyptian Delta rye harvest covers May. Compare it with the following records and then remove Egypt from the comparison.

| Selected rye harvest                    | May dates shared with Egypt |
| --------------------------------------- | --------------------------: |
| MAR002 in Morocco, May 1 to 15          |                          15 |
| KGZ001 in Kyrgyzstan, May 25 to June 10 |                           7 |
| Mediterranean Chile, October 1 to 31    |                           0 |

Morocco and Kyrgyzstan both appear to match Egypt. Their own harvest periods are separated by the nine dates from May 16 through May 24. If simultaneous handling is the question, intersect the actual two periods of interest. A common match with a third country cannot establish that they meet each other.

Chile illustrates a different trap. May 1 to 31 is the local planting window. A search for the month alone can put a planting operation alongside an Egyptian harvest.

## Working backwards from an October deadline

Sudan’s desert and semi-desert sesame harvest closes October 10. Nepal’s Terai window begins October 1 and the selected Ethiopian window begins October 5. The Sudanese period shares ten days with Nepal and six with Ethiopia. Central Punjab opens November 1, too late for either October test.

For any of these comparisons, keep the activity, zone and last acceptable date on the same line. Record whether the question is about overlap, a gap between suppliers or the duration of a combined season. Each requires a different calculation using the same four endpoints.

## Further reading

- [How much can a change of growing zone shift a vegetable harvest?](/journal/data/vegetable-harvest-dates-by-growing-zone)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
