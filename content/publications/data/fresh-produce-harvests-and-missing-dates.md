---
slug: 'fresh-produce-harvests-and-missing-dates'
title: 'How far can a fruit and vegetable calendar take a buyer?'
subtitle: 'Read a blank tomato harvest field differently from two seasons that never meet'
description: 'Use tomato, watermelon, sweetcorn and grape calendars to separate harvest overlap, missing dates and full-year records before contacting suppliers.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '22:28:19'
authors: ['agricultureid-data']
tags: ['Fresh produce', 'Tomato', 'Grape', 'Calendar data']
geographies:
  [
    'Chile',
    'Azerbaijan',
    'Cameroon',
    'Burundi',
    'Côte d’Ivoire',
    'Jordan',
    'Bolivia',
  ]
summary: 'Two Chilean tomato records give two different answers to a comparison with Azerbaijan. One has a separate harvest season. The second lacks harvest dates. That distinction changes the next question a buyer should ask.'
keyPoints:
  [
    'One Mediterranean Chile tomato entry has planting dates alone.',
    'A Cameroon watermelon row supplies harvest dates even though planting is missing.',
    'A full-year grape entry offers little help in selecting a particular week.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/f7f939f88a9f83d1232482e8dab1413c716a9c92/data/calendars/fao.ts
    supports: 'Planting and harvest records for AZE001, AZE004, AZE007, BDI001, BOL002, CHL003, CIV001, CMR001, CMR003, COL001, JOR001, JOR004, JOR006. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'tomato-chilli-eggplant-azerbaijan-colombia-chile',
      'sweetcorn-burundi-cameroon-azerbaijan',
      'watermelon-melon-cameroon-chile-azerbaijan',
      'grapes-apples-jordan-chile-bolivia',
      'tomato-calendar',
      'chili-pepper-calendar',
      'eggplant-calendar',
      'sweetcorn-calendar',
      'watermelon-calendar',
      'melon-calendar',
      'grape-calendar',
      'apple-calendar',
    ]
---

## A zero needs two known harvest periods

Take the June 30 to July 20 tomato harvest in Azerbaijan’s AZE004. A buyer checking for a second origin in Mediterranean Chile will find two planting periods in the same zone. The harvest evidence differs sharply.

| Chile CHL003         | Planting                 | Harvest               | Dates shared with AZE004 |
| -------------------- | ------------------------ | --------------------- | ------------------------ |
| First tomato season  | June 15–July 15          | September 15–March 15 | 0                        |
| Second tomato season | September 15–November 15 | Unreported            | Unknown                  |

For the first season, the Chilean interval passes through New Year and closes more than three months before June 30. For the second, the missing field prevents a calculation. The practical next step is to ask the second grower for picking dates. Using the planting dates as a substitute would give the buyer false precision.

## Reverse the test for watermelon

In Cameroon’s CMR003 the second watermelon entry has a harvest from November 15 to December 31 and lacks planting dates. It can still answer a harvest question. All 47 dates lie inside the Chilean watermelon period, which extends through February 15. Estimating time from planting to harvest would require more information.

For sweetcorn, even complete entries can leave a narrow gap. The selected Burundi and Côte d’Ivoire records both close July 30. The Cameroon entry opens August 1. Azerbaijan’s first AZE001 season includes the intervening July 31. That extra date belongs to a different origin and would need its own transport check.

## Remove broad periods before choosing a week

A Northern Jordan Valley grape record spans January through December. It matches every week. Hide full-year records to see which shorter periods still fit. For example, the selected Chilean grape harvest ends April 30 and the Bolivian one starts June 15. That leaves 45 dates outside both.

Record the zone, season, source date and requested week with each lead. A usual harvest window helps decide whom to call. Confirm current marketable volume, grade, packing and dispatch dates separately before making a commitment.

## Further reading

- [What a one-day cabbage harvest overlap reveals](/journal/data/brassica-harvests-at-the-edges-of-a-month)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
