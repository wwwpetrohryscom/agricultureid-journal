---
slug: 'grain-calendar-gaps-after-a-third-origin'
title: 'Which grain harvest gaps survive a third origin?'
subtitle: 'The shortest remaining break in four grain calendars lasts just one day'
description: 'Check the gaps that remain after a third country joins a barley, wheat, rice or sorghum calendar. Compare the dates gained and the weeks still uncovered.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '00:59:32'
authors: ['agricultureid-data']
tags: ['Grain', 'Sorghum', 'Bread wheat', 'Harvest coverage']
geographies:
  [
    'Chile',
    'Uganda',
    'Ecuador',
    'Sudan',
    'Mali',
    'Ethiopia',
    'Madagascar',
    'Chad',
    'Bolivia',
  ]
summary: 'Bolivia adds 102 harvest days to a sorghum calendar for Madagascar and Chad. May 31 still falls between two seasons. For bread wheat the comparable break in January lasts six days.'
keyPoints:
  [
    'The barley combination leaves all of February and March open.',
    'Ecuador adds dates to two distinct rice harvest gaps.',
    'The sorghum combination covers 346 days and leaves three short breaks.',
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
    supports: 'Planting and harvest records for BOL003, CHL003, CHL004, ECU001, ECU002, ETH004, ETH005, MDG010, MLI002, MLI005, SDN001, SDN002, TCD001, TCD002, UGA010. The date counts and comparisons are AgricultureID calculations.'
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
      'barley-chile-uganda-ecuador',
      'bread-wheat-sudan-uganda-mali',
      'rice-chile-ethiopia-ecuador',
      'sorghum-madagascar-chad-bolivia',
      'barley-calendar',
      'wheat-calendar',
      'rice-calendar',
      'sorghum-calendar',
    ]
---

## A booking for the last day of May

A grain collector choosing between May 30, May 31 and June 1 would see a different answer on each day of the sorghum calendar. Madagascar’s MDG010 record ends on the first date. The June season in Bolivia’s BOL003 begins on the third. The two Chad records start later in the year. That leaves a single day between the two windows.

We repeated this check for four grains. For each crop we started with two countries, combined their local harvest dates and then counted the extra dates supplied by a third. The calculation uses a 365-day year with both endpoints included. We set aside whole-year records so a broad entry could not hide the timing of the shorter seasons.

| Grain       | First two origins   | Days | Third origin | Added days | Days still open |
| ----------- | ------------------- | ---: | ------------ | ---------: | --------------: |
| Barley      | Chile and Uganda    |  216 | Ecuador      |         90 |              59 |
| Bread wheat | Sudan and Uganda    |  210 | Mali         |         89 |              66 |
| Rice        | Chile and Ethiopia  |  144 | Ecuador      |        154 |              67 |
| Sorghum     | Madagascar and Chad |  244 | Bolivia      |        102 |              19 |

## Similar totals, different weeks

The barley pair gains one more day than the wheat pair. Yet a February visit would have very different prospects. Ecuador’s barley record opens April 1. Mali’s wheat harvest already spans the whole of February. For wheat the shorter January break runs from the 26th through the 31st.

The rice example requires two separate checks in the same Ecuadorian zone. The May opening adds dates through August 15. The November opening extends a harvest period that would otherwise end on December 15. In the combined calendar, August 16 to 24 remains uncovered. Including the full-year Ethiopian entry would remove that distinction.

## Read the last column backwards

For sorghum, start with the 19 uncovered dates. Four fall in January, one in May and fourteen in August. A team looking for a complete week to schedule a visit would reach a different decision in August than in May. Check the local season and current field conditions before reserving transport. A seasonal date alone cannot establish that grain will be dry or ready for collection.

## Further reading

- [How much extra harvest time does an oilseed origin add?](/journal/data/oilseed-harvest-days-that-count-twice)
- [How a short vegetable gap changes a weekly order](/journal/data/vegetable-harvest-gaps-for-a-buying-week)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
