---
slug: 'planting-matches-and-harvest-gaps'
title: 'When the same planting dates lead to different harvests'
subtitle: 'What three sugarcane calendars and four legume records reveal about planning by month'
description: 'Compare sugarcane in Bangladesh, Pakistan and Ethiopia with cotton, jute, legumes and root crops. Reproduce shared planting dates and the gaps between harvests.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '18:27:54'
authors: ['agricultureid-data']
tags: ['sugarcane', 'cotton', 'jute', 'pulses', 'yam']
geographies:
  [
    'Bangladesh',
    'Pakistan',
    'Ethiopia',
    'Mali',
    'Nepal',
    'Zambia',
    'Zimbabwe',
    'Egypt',
    'Sudan',
    'Myanmar',
    'Sri Lanka',
    'Liberia',
    'Morocco',
    'Tunisia',
    'Jordan',
  ]
summary: 'Bangladesh and Pakistan have matching sugarcane planting periods in the selected zones. Their harvest windows share only seventeen dates. Two legume pairs show a complete separation of harvests.'
keyPoints:
  [
    'The three sugarcane harvests intersect from January 15 through 31.',
    'Switching Ethiopian cotton zones changes a December overlap to zero.',
    'One pulse pair has eight shared harvest dates despite separate plantings.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/b614201dbd2e502348d426fecee11a546b38e1a3/data/calendars/fao.ts
    supports: 'Planting and harvest records for BGD001, EGY001, ETH001, ETH004, ETH006, JOR002, LBR001, LKA001, MAR003, MLI004, MMR001, NPL001, PAK001, SDN001, TUN004, ZMB003, ZWE001. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'harvest-calendar-explorer',
      'sugarcane-bangladesh-pakistan-ethiopia',
      'cotton-jute-and-mallow',
      'bambara-black-gram-lupin',
      'artichokes-and-yams',
      'sugarcane-calendar',
      'upland-cotton-calendar',
      'jute-calendar',
      'jute-mallow-calendar',
      'bambara-groundnut-calendar',
      'lupin-calendar',
      'black-gram-calendar',
      'artichoke-calendar',
      'jerusalem-artichoke-calendar',
      'yam-calendar',
    ]
---

Sugarcane planting starts on February 15 and ends on March 15 in both Bangladesh’s BGD001 zone and Central Punjab in Pakistan. On a 365-day calendar those are the same 29 dates. A mill scheduling cane deliveries would still need two different harvest calendars.

## Where the three cutting windows meet

| Selected sugarcane zone | Planting                | Harvest                   |
| ----------------------- | ----------------------- | ------------------------- |
| Bangladesh, BGD001      | February 15 to March 15 | January 15 to February 15 |
| Pakistan, PAK001        | February 15 to March 15 | November 1 to January 31  |
| Ethiopia, ETH004        | December 15 to March 10 | December 12 to April 30   |

The Bangladesh harvest begins last and the Pakistan harvest closes first. The resulting January 15 to 31 intersection contains 17 dates. Adding Ethiopia leaves that count unchanged, even though the Ethiopian harvest alone covers more than four months.

The dates recur annually. The FAO entries do not connect a specific cutting with the planting that established the stand. A subtraction across columns would therefore give an unreliable estimate of age.

## What changes when a zone changes?

Mali’s selected upland cotton harvest covers November and December. Ethiopia’s humid zone intersects it on December 20 through 31. Substitute Ethiopia’s arid zone and the shared count falls from twelve to zero.

Product identity matters too. The selected jute harvests in Nepal and Zambia do not intersect. Pair Zambian jute with Egyptian jute mallow and all 59 Zambian dates fit. The second comparison concerns a different crop.

## Three ways to interpret a shared planting period

| Crop and countries                     | Shared planting dates | Shared harvest dates |
| -------------------------------------- | --------------------: | -------------------: |
| Bambara groundnut, Zimbabwe and Zambia |                    15 |                    0 |
| Lupin, Egypt and Sudan                 |                    10 |                    0 |
| Black gram, Myanmar and Sri Lanka      |                     0 |                    8 |

The first Bambara groundnut harvest closes April 15 and the next opens May 1. The fifteen intervening dates happen to equal the shared planting count. Nothing in the records establishes a causal connection.

For a final check on names, compare globe artichoke in Morocco and Tunisia, then switch to Jerusalem artichoke in Egypt. The 47 shared dates for the first pair fall to six for Tunisia and Egypt. The change involves both geography and crop identity. Keep both fields in the export, together with the original update year. The selected records span 2020 through 2025.

## Further reading

- [Which fruit calendars can narrow a buying season?](/journal/data/fruit-calendars-without-a-picking-peak)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
