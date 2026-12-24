---
slug: 'potatoes-and-cassava-keeping-december-covered'
title: 'Why do potatoes need two origins and cassava three?'
subtitle: 'Two routes to a full harvest calendar and a pair of garlic calendars with identical totals'
description: 'Compare the December handover for potatoes and cassava. Check how onion and garlic harvests move across the year when only two countries remain.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '11:59:51'
authors: ['agricultureid-data']
tags: ['Cassava', 'Potatoes', 'Onions', 'Garlic', 'Harvest calendars']
geographies:
  [
    'Bolivia',
    'Colombia',
    'Niger',
    'Somalia, Fed. Rep.',
    'Chile',
    'Eritrea',
    'Equatorial Guinea',
    'Chad',
    "Cote d'Ivoire",
    'Ecuador',
    'Ethiopia',
    'Morocco',
    'Tunisia',
  ]
summary: 'Chad and Eritrea cover every potato date between them. The best cassava pair misses 30 dates at the end of December, all covered by Somalia.'
keyPoints:
  [
    'Chad opens its potato season the day after Eritrea closes.',
    'Somalia adds December 2 through 31 to the Bolivia and Niger cassava calendar.',
    'Two different garlic pairs each retain 273 days and leave different months open.',
  ]
sources:
  - id: source-fao
    title: Crop Calendar by country, crop and activity
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-24'
    url: https://data.apps.fao.org/catalog/dataset/crop-calendar-by-country-crop-and-activity
    supports: Source calendar with sowing and harvest activities by crop and zone.
  - id: source-faohelp
    title: Crop Calendar and agroecological zones
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-24'
    url: https://www.fao.org/sustainable-development-goals-helpdesk/transform/article-detail/crop-calendar/en
    supports: Geographic scope and intended use of the FAO Crop Calendar.
  - id: source-held
    title: Regional calendar records, September 3, 2026 extract
    organization: AgricultureID
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-24'
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/e434da4ece7db549409bfd9b3705caeef7815e85/data/calendars/fao.ts
    supports: 'Planting and harvest records for BOL003, BOL004, CHL003, CIV003, CIV004, COL003, ECU002, ERI001, ERI005, ETH003, ETH004, GNQ001, GNQ002, MAR001, MAR005, NER003, NER004, SOM003, TCD001, TCD002, TUN002, TUN004. The date counts and comparisons are AgricultureID calculations.'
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
      'global-crop-supply-diversification-explorer',
      'global-crop-supply-resilience-explorer',
      'global-crop-supply-gap-explorer',
      'global-crop-supply-calendar',
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'cassava-niger-bolivia-and-december',
      'potato-eritrea-chad-and-two-other-origins',
      'onion-ethiopia-chad-ecuador-and-cote-divoire',
      'garlic-equal-totals-different-gaps',
      'cassava-calendar',
      'potato-calendar',
      'onion-calendar',
      'garlic-calendar',
    ]
---

## December 1 gives two different answers

On November 30 the potato calendar for Eritrea reaches its last date. On December 1 Chad takes over and continues to January 31. Eritrea resumes February 1. The two calendars have no shared date, yet together they cover the entire year.

December 1 also marks a transition for cassava. Niger finishes that day, and Somalia begins. Count the endpoints carefully. Bolivia and Niger together already cover December 1. Somalia’s contribution to the length of their calendar is the 30 days that follow. Its January dates overlap Bolivia.

## Look at the remaining pair

| Crop    | Dates across four countries | Most dates in a pair | Fewest dates in a pair | Minimum for all dates |
| ------- | --------------------------: | -------------------: | ---------------------: | --------------------: |
| Cassava |                         365 |                  335 |                    199 |                     3 |
| Potato  |                         365 |                  365 |                    155 |                     2 |
| Onion   |                         309 |                  259 |                    150 |                     3 |
| Garlic  |                         334 |                  273 |                    153 |                     3 |

For a visit to a potato harvest in December, neither Chile nor Equatorial Guinea can replace Chad in this group. Both have harvest windows in April and May, when Eritrea is also active. The calendar has three countries on those 61 days and only one in December.

The onion comparison shows how to identify a specific shortfall. Ecuador with Ethiopia reaches 259 dates. Ethiopia ends on December 12. Ecuador resumes on February 1. Chad supplies the missing 19 days in December and all 31 in January. The fourth country, Côte d’Ivoire, adds overlap during February and March. Even the full group has no recorded harvest from July 31 through September 24.

## The tie that hides two different schedules

A person with an August garlic visit in mind could be misled by a ranking based only on the number of dates. Chad with Ecuador has 273 days. Chad with Morocco also has 273. The first pair lacks August and September. The second lacks April and July. For an August trip, only the Moroccan pairing has the desired window.

Here the open month of October belongs to neither pair and to none of the other combinations. Comparing each pair to the 334 dates actually represented by the group keeps that October break separate from dates lost through a change in countries.

The figures use the union of local FAO harvest dates within each country, excluding individual full-year entries. Both endpoints count in a recurring 365-day calendar. Storage, market availability, quantities and delivery times require separate evidence.

## Further reading

- [How two 70% harvest shares leave different gaps](/journal/data/potato-and-cassava-same-share-different-gaps)

- [Which vegetable dates survive any two country losses?](/journal/data/vegetable-harvests-when-two-origins-drop-out)
- [Why does a longer onion calendar still lose a week?](/journal/data/roots-and-bulbs-coverage-after-a-country-drops-out)
- [Where do cassava, potato, onion and garlic harvests leave a break?](/journal/data/roots-and-bulbs-between-harvest-windows)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
