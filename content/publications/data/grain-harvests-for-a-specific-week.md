---
slug: 'grain-harvests-for-a-specific-week'
title: 'Which grain harvests cover a whole week in July?'
subtitle: 'Move a seven-day enquiry by six days and the list of qualifying wheat zones changes'
description: 'Check which wheat harvests cover July 24 to 30 in Ethiopia, Ecuador and Burundi. Compare two weeks and test the same method on barley, oats and millet.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '22:28:22'
authors: ['agricultureid-data']
tags: ['Bread wheat', 'Barley', 'Millet', 'Harvest windows']
geographies:
  [
    'Ethiopia',
    'Ecuador',
    'Burundi',
    'Colombia',
    'Bolivia',
    'Cameroon',
    'Ghana',
    'Guinea',
    'Côte d’Ivoire',
  ]
summary: 'A week at the end of July tests the difference between touching a month and covering a date range. Two of three bread wheat records cover the first week in this example. Move the dates and a different pair qualifies.'
keyPoints:
  [
    'July 30 belongs to all three selected bread wheat windows.',
    'Only the Ecuadorian record covers both seven-day requests in full.',
    'On the Bolivian Altiplano, the selected oat harvest extends 15 days beyond barley.',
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
    supports: 'Planting and harvest records for AZE001, BDI003, BGD003, BOL001, CHL003, CIV003, CMR001, COL003, ECU002, ETH003, GHA004, GIN003. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'bread-wheat-july-ethiopia-ecuador-burundi',
      'barley-bolivia-chile-colombia-bangladesh',
      'oats-bolivia-chile-colombia-azerbaijan',
      'millet-ghana-guinea-cameroon-cote-divoire',
      'wheat-calendar',
      'barley-calendar',
      'oats-calendar',
      'millet-calendar',
    ]
---

## Start with the week a mill wants to check

Imagine a mill drawing up a list of places to call about bread wheat. It wants to know where a usual harvest includes the whole of July 24 through 30. A July filter gives it three plausible leads in the FAO records below. One lead has only the last day of the week in view.

| Zone                      | Usual harvest        | July 24–30 | July 30–August 5 |
| ------------------------- | -------------------- | ---------- | ---------------- |
| Ethiopia ETH003, season 1 | June 10–July 30      | 7 days     | 1 day            |
| Ecuador ECU002, season 1  | July 15–September 30 | 7 days     | 7 days           |
| Burundi BDI003            | July 30–August 15    | 1 day      | 7 days           |

The two requests have a date in common. July 30 is also the only day shared by the three harvests. The mill could move a call scheduled for that day between the three zones. A request for a whole week requires a choice.

## Hold the place fixed and change the grain

On the Bolivian Altiplano, the selected oats and barley records open together on March 1. Barley closes on March 31. Oats run until April 15. For a check from March 29 through April 4, barley covers three dates and oats cover seven.

In Colombia’s Andina zone the first barley window also closes on March 31. A second entry starts July 1. Joining the January opening of the first with the October close of the second would manufacture a spring harvest across the intervening months.

## Check the shorter interval first

The selected millet entries for Ghana, Guinea, Cameroon and Côte d’Ivoire all contain October 1 through 15. Extend that request through October 31 and the Cameroonian window stops halfway. Before using these results, check the commodity label. The source groups these entries under Mil africain.

In the Global Harvest Availability Explorer, start with any overlap and inspect the local names. Then require full coverage and look at which entries disappear. Each count includes both endpoints on a recurring 365-day calendar. Ask the remaining contacts about this season’s field progress, grain quality and drying time before setting a delivery date.

## Further reading

- [How to spot a gap between two pulse harvests](/journal/data/pulses-and-cassava-between-seasons)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
