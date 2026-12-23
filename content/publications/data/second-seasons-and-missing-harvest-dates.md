---
slug: 'second-seasons-and-missing-harvest-dates'
title: 'What a second planting season tells us about harvest'
subtitle: 'How to preserve separate crop cycles when one operation has no recorded dates'
description: 'Follow the second niger seed season in Ethiopia, two spinach harvests in Timor-Leste and a November boundary in Nepal without filling gaps in FAO records.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '17:51:21'
authors: ['agricultureid-data']
tags: ['oilseeds', 'safflower', 'niger seed', 'turmeric', 'spinach']
geographies: ['Ethiopia', 'Timor-Leste', 'Nepal']
summary: 'Ethiopia’s moist zone has dates for two niger seed plantings and one harvest. A second planting can overlap safflower completely while the harvest comparison remains unresolved.'
keyPoints:
  [
    'The first Ethiopian oilseed pair shares eight harvest dates.',
    'The two Malabar spinach harvests in the South Coast Lowland leave 30 dates between them.',
    'Moving the turmeric comparison from the Terai to the hills changes its geographic meaning.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/0ad5dbac1af2e8f9740fc5f6bd55dd7e2553b8b4/data/calendars/fao.ts
    supports: 'Planting and harvest records for ETH004, NPL001, NPL002, TLS006. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'timor-leste-lowland-harvests',
      'nepal-turmeric-niger-seed',
      'ethiopia-safflower-niger-seed',
      'jackfruit-calendar',
      'water-spinach-calendar',
      'arrowroot-calendar',
      'malabar-spinach-calendar',
      'turmeric-calendar',
      'niger-seed-calendar',
      'safflower-calendar',
    ]
---

A missing harvest date can look like a welcome break in a crowded field calendar. A blank cell on a farm planning sheet might even free up a crew. In the FAO record for niger seed in Ethiopia’s moist zone, there is no basis for that decision.

## Two oilseeds in one zone

The first season offers an unusually clear comparison. Both planting periods open March 6. The niger seed period closes March 23, a week before safflower. The first harvests meet from July 23 through July 30, inclusive.

| Moist zone, ETH004 | Planting          | Harvest                     |
| ------------------ | ----------------- | --------------------------- |
| Safflower, first   | March 6 to 30     | June 15 to July 30          |
| Niger seed, first  | March 6 to 23     | July 23 to August 15        |
| Safflower, second  | May 25 to July 30 | September 25 to November 22 |
| Niger seed, second | June 5 to 23      | Unreported                  |

The second niger seed planting shares all 19 dates with safflower. Copying the first season’s harvest into the blank would imply zero shared harvest dates with second-season safflower. Assigning the second safflower harvest to both would imply complete agreement. Both results would be inventions.

## A real interval between two entries

In Timor-Leste’s South Coast Lowland, both Malabar spinach seasons have harvest endpoints. The first finishes July 25 and the second opens August 25. Six dates at the end of July and 24 at the start of August fall between the entries.

| Crop in TLS006          | Recorded harvest         |
| ----------------------- | ------------------------ |
| Jackfruit               | February 28 to April 30  |
| Water spinach           | April 25 to May 25       |
| Arrowroot               | May 30 to June 30        |
| Malabar spinach, first  | June 25 to July 25       |
| Malabar spinach, second | August 25 to September 5 |

That second spinach harvest has no dates in common with arrowroot. Here a zero follows from two complete windows, which is exactly what the Ethiopian comparison lacks.

## A zone change in Nepal

Turmeric in Nepal’s Terai closes on November 15, after sharing 15 dates with the local niger seed harvest. Hill turmeric opens that same day. Comparing the hill record with Terai niger seed increases the count to 31, but the result now describes two locations.

The entries were updated in February 2021. Retaining crop, zone, season number and operation in every exported row lets a reader reproduce all three distinctions without treating a historical calendar as a forecast.

## Further reading

- [When overlapping planting dates lead to separate harvests](/journal/data/how-much-of-a-harvest-window-is-shared)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
