---
slug: 'full-year-harvest-windows-and-peak-supply'
title: 'Can a full-year harvest calendar reveal a supply peak?'
subtitle: 'Reading broad FAO entries alongside narrower planting and harvest periods'
description: 'Inspect the limits of year-round harvest records for cocoa, coffee and oil palm in Liberia, black pepper in Gabon and lychee and asparagus in Mauritius.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '17:51:20'
authors: ['agricultureid-data']
tags: ['cocoa', 'coffee', 'oil palm', 'black pepper', 'lychee', 'supply']
geographies: ['Liberia', 'Gabon', 'Mauritius']
summary: 'A full-year record can contain every harvest date of a second crop without identifying a single peak week. Planting entries in the same table can be much more specific.'
keyPoints:
  [
    'In Liberia, May is common to both planting periods for three crops.',
    'A year-long pepper interval contains both separate onion harvests by construction.',
    'The Mauritius records give 92 asparagus planting dates in each zone.',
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
    supports: 'Planting and harvest records for GAB003, LBR001, LBR003, MUS001, MUS002. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'liberia-cocoa-coffee-oil-palm',
      'gabon-pepper-welsh-onion',
      'mauritius-lychee-asparagus',
      'cocoa-calendar',
      'coffee-calendar',
      'oil-palm-calendar',
      'black-pepper-calendar',
      'welsh-onion-calendar',
      'lychee-calendar',
      'asparagus-calendar',
    ]
---

A trader trying to schedule a collection truck for cocoa, coffee and oil palm in Liberia can find 365 shared harvest dates in the calendar. That impressive count leaves the trader with precisely the same choice of weeks as before opening the table.

The useful distinction lies one column earlier. The planting periods identify which months the three crops share and where the start shifts. The FAO records treat coffee as a broad category, so the comparison cannot separate individual coffee species.

## Two Liberian zones and a single month in common

| Zone                  | Planting for all three crops | Harvest for all three crops |
| --------------------- | ---------------------------- | --------------------------- |
| Coastal Plains        | May 1 to June 30             | January 1 to December 31    |
| Lower Tropical Forest | April 1 to May 31            | January 1 to December 31    |

Each planting period contains 61 dates. Restrict a planning exercise to dates common to both areas and the answer falls to 31, all in May. A nursery could start its local enquiries there. The table says nothing about first bearing age or the proportion of annual production collected in any month.

## A misleading impression of precision in Gabon

Black pepper has a full-year harvest record in zone GAB003. Welsh onion has two shorter periods. Count dates on a 365-day year, including both endpoints.

| Onion season | Harvest period            | Dates inside the pepper period |
| ------------ | ------------------------- | -----------------------------: |
| First        | February 15 to March 30   |                             44 |
| Second       | September 1 to October 15 |                             45 |

The additional date in the second row comes entirely from the length of the onion season. There is no information about how pepper volumes change between March and September. A comparison that ranks the two rows by overlap would simply rank the lengths of the onion periods.

## Where the Mauritius records narrow the question

In both the Coastal Belt and Inlands, asparagus planting runs from March through May. The 92 dates contrast with the full-year entries for lychee planting and for harvest of either crop. Repeating the same observation across two zones supplies geographic coverage without adding any monthly detail.

For a supply forecast, request weekly arrivals from the intended collection points and separate local production from deliveries brought in from elsewhere. The February 2021 zone records can help frame that request. They cannot establish a delivery peak or guarantee year-round stock.

## Further reading

- [Fruit harvests that meet, overlap or finish in reverse order](/journal/data/three-ways-fruit-harvests-meet)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
