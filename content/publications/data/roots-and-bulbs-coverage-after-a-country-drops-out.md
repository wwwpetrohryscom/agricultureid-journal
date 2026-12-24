---
slug: 'roots-and-bulbs-coverage-after-a-country-drops-out'
title: 'Why does a longer onion calendar still lose a week?'
subtitle: 'Follow the December handover and the April gain separately'
description: 'Compare onion, garlic, potato and cassava harvest windows after changing one country. See how a longer calendar can lose specific December or July dates.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '01:42:01'
authors: ['agricultureid-data']
tags: ['Onion', 'Potato', 'Garlic', 'Cassava', 'Harvest coverage']
geographies:
  [
    'Chad',
    'Ethiopia',
    'Pakistan',
    'Bolivia',
    'Niger',
    'Cabo Verde',
    'Somalia',
    'Sierra Leone',
    'Eritrea',
    'Mauritius',
    'Chile',
    'Ecuador',
    'Sudan',
    'Morocco',
  ]
summary: 'Bolivia adds all of April to an onion calendar with Ethiopia and Pakistan. It leaves seven dates in December that Chad used to cover. The same calculation exposes a complete July gap for cassava.'
keyPoints:
  [
    'The revised onion calendar grows by 23 days while losing December 13–19.',
    'July is missing from a 334-day cassava calendar.',
    'Mauritius becomes essential to August potato coverage when Eritrea leaves.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/2dcd0698a1877c9d5a6eaf83023b5e9c5a163ab2/data/calendars/fao.ts
    supports: 'Planting and harvest records for BOL001, BOL002, CHL003, CPV005, ECU002, ERI001, ERI005, ETH003, ETH004, MAR001, MAR005, MUS001, MUS002, MUS003, NER003, NER004, PAK014, SDN001, SLE001, SLE002, SLE003, SOM003, TCD001, TCD002. The date counts and comparisons are AgricultureID calculations.'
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
      'global-crop-supply-resilience-explorer',
      'global-crop-supply-gap-explorer',
      'global-crop-supply-calendar',
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'cassava-replacing-niger-with-sierra-leone',
      'potato-replacing-eritrea-with-chile',
      'onion-replacing-chad-with-bolivia',
      'garlic-replacing-ecuador-with-morocco',
      'cassava-calendar',
      'potato-calendar',
      'onion-calendar',
      'garlic-calendar',
    ]
---

## Start with the closing date in Ethiopia

For someone tracking onions in mid-December, Ethiopia’s September 25 to December 12 harvest sets the boundary. Pakistan’s relevant period ended in June. Chad is the only one of the three with a recorded harvest on December 13.

Change Chad to Bolivia. The first Bolivian opening after the Ethiopian close is December 20. The following February, the two Bolivian windows overlap. Together they continue through April 30. Pakistan starts the next day.

That sequence adds a complete April and loses December 13–19. The annual count goes from 279 to 302. A team looking for a seven-day visit in December will want to see the individual dates before using that larger number.

## A second calendar that gets longer

| Crop    | Starting days | Removed | Retained | Alternative  | Restored | New elsewhere | Revised days |
| ------- | ------------: | ------- | -------: | ------------ | -------: | ------------: | -----------: |
| Onion   |           279 | Chad    |      170 | Bolivia      |      102 |            30 |          302 |
| Cassava |           307 | Niger   |      124 | Sierra Leone |      152 |            58 |          334 |
| Potato  |           365 | Eritrea |      184 | Chile        |       93 |             0 |          277 |
| Garlic  |           291 | Ecuador |      139 | Morocco      |       61 |            30 |          230 |

Sierra Leone covers January 16 through March 14 in a cassava calendar that retains Cabo Verde and Somalia. These 58 days were absent from the group with Niger. The long Sierra Leone record ends June 30 and resumes August 1. July is entirely lost. The gain of 27 dates over the year conceals that change.

## When a country with no exclusive dates matters

In the potato example, every harvest date in Mauritius also occurs in Eritrea. If the test removes Mauritius, the calendar still covers all 365 days. If it removes Eritrea, Mauritius is the only remaining country alongside Chad to cover August. Its role changes with the question.

Garlic illustrates a different boundary. Morocco covers August 1–30 before Mauritius opens August 31. Those 30 days improve the calendar, yet all of the actual recovery of Ecuador’s lost dates occurs earlier, in May and June.

Each comparison combines the local FAO records by country, omits whole-year entries and counts each date once. The figures describe normal harvest timing. A discussion of onions held in storage would require separate evidence on stock age, handling and delivery.

## Further reading

- [Why do potatoes need two origins and cassava three?](/journal/data/potatoes-and-cassava-keeping-december-covered)
- [How much of a full cucumber or watermelon calendar survives?](/journal/data/vegetables-how-much-of-a-full-year-survives)
- [Where do cassava, potato, onion and garlic harvests leave a break?](/journal/data/roots-and-bulbs-between-harvest-windows)
- [Can three potato seasons cover the turn of the year?](/journal/data/root-and-bulb-harvests-across-new-year)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
