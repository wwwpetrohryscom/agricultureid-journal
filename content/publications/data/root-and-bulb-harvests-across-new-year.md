---
slug: 'root-and-bulb-harvests-across-new-year'
title: 'Can three potato seasons cover the turn of the year?'
subtitle: 'A December potato record links two longer harvests in Eritrea and Niger'
description: 'Follow potato harvests across New Year in Eritrea, Myanmar and Niger. Compare a gap in yam, a shared onion date and two short breaks in garlic.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '23:18:45'
authors: ['agricultureid-data']
tags: ['Potato', 'Storage', 'Garlic', 'Harvest intervals']
geographies:
  [
    'Eritrea',
    'Myanmar',
    'Niger',
    'Equatorial Guinea',
    'Côte d’Ivoire',
    'Chile',
    'Sudan',
    'Uganda',
    'Morocco',
    'Ethiopia',
  ]
summary: 'The fourth potato record in a Myanmar zone covers a complete December. Removing that one row leaves an entire month between two selected harvests. Other roots and bulbs show how much depends on the exact opening day.'
keyPoints:
  [
    'A Myanmar potato record supplies every December date between the other two selected periods.',
    'The Chilean and Sudanese onion harvests share January 15.',
    'July 31 and October 1 fall between successive garlic harvests.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/c6541c0e30dd298c4cbef8f367ad136313df8d14/data/calendars/fao.ts
    supports: 'Planting and harvest records for CHL003, CIV002, ERI001, ETH003, GNQ001, MAR005, MMR006, NER001, SDN001, UGA008. The date counts and comparisons are AgricultureID calculations.'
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
      'global-crop-supply-calendar',
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'potato-eritrea-myanmar-niger',
      'yam-equatorial-guinea-cote-divoire',
      'onion-chile-sudan',
      'garlic-uganda-morocco-ethiopia',
      'potato-calendar',
      'yam-calendar',
      'onion-calendar',
      'garlic-calendar',
    ]
---

## December is doing all the work

A potato buyer looking at one Eritrean and one Nigerien record sees a month between them. The Eritrean period ends November 30. The Nigerien period opens January 1. Adding Myanmar’s fourth MMR006 entry closes the whole gap.

| Potato record            | Starts      | Ends        | Days covered |
| ------------------------ | ----------- | ----------- | ------------ |
| Eritrea ERI001           | September 1 | November 30 | 91           |
| Myanmar MMR006, season 4 | December 1  | December 31 | 31           |
| Niger NER001             | January 1   | June 1      | 152          |

From September 1 through June 1 the three periods cover 274 dates in succession. Only one of those dates falls in June. A request to visit a field on June 2 needs another source. A request for stored potatoes on the same day needs information about the store.

## Compare the dates that touch

In the second Mediterranean Chilean onion season January 15 is the last harvest day. In Sudan’s SDN001 it is the first. The same pattern occurs at planting, where both records include September 15. A single common date at each operation tells us little about the duration of a commercial shipping programme.

For yam, the selected Equatorial Guinea entry ends on September 30. The next period in Côte d’Ivoire starts on October 15. The first 14 days of October lie outside both windows. The remaining 17 belong to the second.

## Look at opposite ends of a month

The garlic sequence has breaks that are easy to miss in a monthly table. Uganda closes July 30 and Morocco opens August 1. Morocco closes September 30 and Ethiopia opens October 2. That leaves July 31 and October 1 uncovered.

Each calculation refers to the named local periods. A country view may include other zones. Before making a purchase, ask separately when the crop was lifted, when curing finished and what quantity is still in suitable condition.

## Further reading

- [When can a produce buyer compare two origins in the same week?](/journal/data/fresh-vegetables-two-origin-harvest-calendar)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
