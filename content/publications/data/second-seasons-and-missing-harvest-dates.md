---
slug: 'second-seasons-and-missing-harvest-dates'
title: 'What a second planting season tells us about harvest'
subtitle: 'Two planting periods can lead to the same dates on a harvest calendar'
description: 'Follow the second niger seed season in Ethiopia, two spinach harvests in Timor-Leste and a November boundary in Nepal without filling gaps in FAO records.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
dateModified: '2026-12-23'
publishedTimeUtc: '17:51:21'
authors: ['agricultureid-data']
tags: ['oilseeds', 'safflower', 'niger seed', 'turmeric', 'spinach']
geographies: ['Ethiopia', 'Timor-Leste', 'Nepal']
summary: 'In Ethiopia’s moist zone, both niger seed seasons share one harvest window. A comparison with safflower produces eight shared harvest dates for the first pair and none for the second.'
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
  - id: source-sessions
    title: FAO Crop Calendar local seasons
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://api-cropcalendar.apps.fao.org/
    supports: Paired sowing and harvest dates for the same crop and zone, checked against the aggregate table.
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

Two planting windows and a single harvest period appear in the FAO activity table for niger seed in Ethiopia’s moist zone. A planner deciding when to book a crew needs to know which planting the harvest belongs to. The local season records point to both.

## Two oilseeds in one zone

The first season offers an unusually clear comparison. Both planting periods open March 6. The niger seed period closes March 23, a week before safflower. The first harvests meet from July 23 through July 30, inclusive.

| Moist zone, ETH004 | Planting          | Harvest                     |
| ------------------ | ----------------- | --------------------------- |
| Safflower, first   | March 6 to 30     | June 15 to July 30          |
| Niger seed, first  | March 6 to 23     | July 23 to August 15        |
| Safflower, second  | May 25 to July 30 | September 25 to November 22 |
| Niger seed, second | June 5 to 23      | July 23 to August 15        |

The second niger seed planting shares all 19 dates with safflower. The harvests separate completely. By the time the second safflower harvest starts on September 25, the niger seed window has been closed for over a month. Counting each season’s dates independently would double the number of distinct niger seed harvest days.

## A real interval between two entries

In Timor-Leste’s South Coast Lowland, both Malabar spinach seasons have harvest endpoints. The first finishes July 25 and the second opens August 25. Six dates at the end of July and 24 at the start of August fall between the entries.

| Crop in TLS006          | Recorded harvest         |
| ----------------------- | ------------------------ |
| Jackfruit               | February 28 to April 30  |
| Water spinach           | April 25 to May 25       |
| Arrowroot               | May 30 to June 30        |
| Malabar spinach, first  | June 25 to July 25       |
| Malabar spinach, second | August 25 to September 5 |

That second spinach harvest has no dates in common with arrowroot. As with the second Ethiopian oilseed pair, the zero follows from two complete harvest windows.

## A zone change in Nepal

Turmeric in Nepal’s Terai closes on November 15, after sharing 15 dates with the local niger seed harvest. Hill turmeric opens that same day. Comparing the hill record with Terai niger seed increases the count to 31, but the result now describes two locations.

The entries were updated in February 2021. Retaining crop, zone, season number and operation in every exported row lets a reader reproduce all three distinctions without treating a historical calendar as a forecast.

## Calendar update

On December 23, 2026, we checked the FAO activity export against the local season records. The second Ethiopian niger seed harvest dates previously left open in this article are now confirmed by the matching [FAO Crop Calendar entry](https://api-cropcalendar.apps.fao.org/). The counts above use the revised dates.

## Further reading

- [When overlapping planting dates lead to separate harvests](/journal/data/how-much-of-a-harvest-window-is-shared)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
