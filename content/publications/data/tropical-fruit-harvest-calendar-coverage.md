---
slug: 'tropical-fruit-harvest-calendar-coverage'
title: 'What a year-round fruit harvest can tell a buyer'
subtitle: 'Separating wide calendar coverage from evidence of a picking peak'
description: 'Read banana, avocado, papaya, citrus and date palm harvest calendars. Learn what one common day, a full year and a shorter local window each establish.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '19:28:16'
authors: ['agricultureid-data']
tags: ['Fruit', 'Banana', 'Avocado', 'Harvest dates']
geographies:
  [
    'Ecuador',
    'Bolivia',
    'Uganda',
    'Bangladesh',
    'Timor-Leste',
    'Madagascar',
    'Chile',
    'Mauritius',
    'Liberia',
    'Jordan',
    'Chad',
  ]
summary: 'A full year of harvest dates can reproduce the entire shorter interval in a comparison. Tropical fruit records show when the overlap narrows a choice and when it leaves the timing question open.'
keyPoints:
  [
    'Bolivia shares 31 banana dates with two very different reference periods.',
    'Two avocado harvests meet on August 1 alone.',
    'A 365-day date palm intersection cannot identify a peak month.',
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
    supports: 'Planting and harvest records for BGD018, BOL003, CHL003, ECU001, JOR001, LBR001, MDG004, MDG006, MUS001, TCD003, TLS001, TLS003, UGA004. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'banana-coconut-harvest-windows',
      'avocado-papaya-madagascar-timor-leste',
      'citrus-date-palm-calendar-limits',
      'banana-calendar',
      'coconut-calendar',
      'avocado-calendar',
      'papaya-calendar',
      'citrus-calendar',
      'date-palm-calendar',
    ]
---

Suppose a buyer needs bananas in the last week of June. A calendar that lists the entire year includes that week, as does a much shorter season centred on July. The second record narrows the possible harvest dates. Neither one gives a firm delivery commitment.

## Read the shorter period first

The Bolivian plains and humid tropics entry lists June 15 through July 15. Compare its 31 days with two other banana records.

| Reference zone          | Harvest                  | Days in common with Bolivia |
| ----------------------- | ------------------------ | --------------------------: |
| Ecuador, coastal region | January 1 to December 31 |                          31 |
| Uganda, West Nile       | March 15 to November 30  |                          31 |

Both cover every Bolivian date. The Ecuadorian result would be identical for any 31-day period. Moving the comparison to December would still yield 31 dates with Ecuador and none with the Ugandan record. That is why the length of the reference period matters alongside the overlap.

## One day apart or one day together?

Two pairs of fruit calendars look almost consecutive. Their endpoints make them different.

| Pair                             | First harvest closes | Second harvest opens | Common dates |
| -------------------------------- | -------------------- | -------------------- | -----------: |
| Avocado, Timor-Leste and Chile   | August 1             | August 1             |            1 |
| Papaya, Mauritius and Madagascar | May 31               | June 1               |            0 |

For avocado the Northern Upland record in Timor-Leste still includes the day the Chilean Mediterranean season starts. For papaya the Mauritian Coastal Belt ends before the southern highlands of Madagascar begin. Both sequences have continuous calendar coverage at the boundary. Only one has an overlap.

## When a large number tells you very little

The Central West citrus harvest in Madagascar runs from April 1 to June 30. Pair it with either the coastal plains of Liberia or the Coastal Belt of Mauritius and the answer is 91 shared days. Both reference periods cover the full year, so Madagascar determines the entire result.

The date palm entries for the Northern Jordan Valley and the Saharan zone of Chad go further. The two calendars share 365 harvest dates. No month can be singled out using that statistic. It also says nothing about differences between cultivars or weekly packing volumes.

For an actual order, keep the calendar as a first check. Ask for the variety, recent packhouse volumes and the proposed dispatch week before treating a listed month as a reliable supply period.

## Further reading

- [Which season belongs in a taro or pulse comparison?](/journal/data/second-seasons-in-taro-and-pulses)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
