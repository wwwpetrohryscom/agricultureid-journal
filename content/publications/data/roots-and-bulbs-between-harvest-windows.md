---
slug: 'roots-and-bulbs-between-harvest-windows'
title: 'Where do cassava, potato, onion and garlic harvests leave a break?'
subtitle: 'Two crops share an Ecuadorian opening and gain different numbers of days'
description: 'Compare seasonal coverage for cassava, potato, onion and garlic across three origins. See why a common opening date produces different gains for onion and garlic.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '00:59:30'
authors: ['agricultureid-data']
tags: ['Potato', 'Cassava', 'Onion', 'Garlic']
geographies:
  [
    'Niger',
    'Somalia',
    'Bolivia',
    'Mauritius',
    'Malawi',
    'Eritrea',
    'Ethiopia',
    'Chad',
    'Ecuador',
  ]
summary: 'The onion and garlic records for Ecuador’s ECU002 both open February 1. Their contributions differ by 47 days because the closing dates and the existing coverage differ.'
keyPoints:
  [
    'Ecuador adds 75 onion days and 122 garlic days to the respective starting pairs.',
    'The potato calendar still has a December to January gap.',
    'The earlier Bolivian cassava window covers the second half of January.',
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
    supports: 'Planting and harvest records for BOL003, BOL004, ECU002, ERI001, ERI005, ETH003, ETH004, MUS001, MUS002, MUS003, MWI003, NER003, NER004, SOM003, TCD001, TCD002. The date counts and comparisons are AgricultureID calculations.'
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
      'cassava-niger-somalia-bolivia',
      'potato-mauritius-malawi-eritrea',
      'onion-ethiopia-chad-ecuador',
      'garlic-mauritius-chad-ecuador',
      'cassava-calendar',
      'potato-calendar',
      'onion-calendar',
      'garlic-calendar',
    ]
---

## Why a February opening first adds time in April

Consider a buyer looking at onions from Ethiopia and Chad and garlic from Mauritius and Chad. In both cases the harvest period in Ecuador’s ECU002 starts February 1. In both cases Chad already supplies dates through March 31. The first additional day is therefore April 1.

The difference appears in June. The Ethiopian onion calendar reopens June 15. From that point to June 30, Ecuador offers an overlapping origin. For garlic the Ecuadorian harvest continues through July 31 and the next opening in Mauritius comes on August 31.

| Crop    | Days with the first two origins | Additional origin | Extra days | Total days |
| ------- | ------------------------------: | ----------------- | ---------: | ---------: |
| Onion   |                             234 | Ecuador           |         75 |        309 |
| Garlic  |                             213 | Ecuador           |        122 |        335 |
| Potato  |                             139 | Eritrea           |        164 |        303 |
| Cassava |                             260 | Bolivia           |        105 |        365 |

The 47-day difference between the two bulb crops consists of the last 16 days of June and all 31 days of July. Both calculations exclude individual full-year entries. A calendar that includes them answers a broader question about reported coverage.

## A winter gap in the potato calendar

Start with Mauritius and Malawi. Their records cover March 30 to April 15 and August through November. Eritrea extends the calendar backwards into February and fills the stretch from April 16 to July 31. All 62 dates in December and January still lie outside the combined windows.

## Which zone closes the cassava gap?

Niger and Somalia leave January 16 to April 30 open. The February start in Bolivia’s BOL003 would cover most of those dates, leaving 16 days in January. BOL004 starts on January 1 and covers the whole break. Using the earlier local record changes the answer for a collection planned in the third week of January.

All four comparisons count recurring harvest dates from the FAO records, including the first and last day. A storage decision also requires evidence about how long a particular crop can be held, its condition at harvest and the facilities available at each location.

## Further reading

- [Which weeks disappear in a monthly vegetable calendar?](/journal/data/vegetable-harvest-gaps-for-a-buying-week)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
