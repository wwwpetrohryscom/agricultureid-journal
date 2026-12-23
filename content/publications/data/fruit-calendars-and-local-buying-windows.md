---
slug: 'fruit-calendars-and-local-buying-windows'
title: 'Which fruit calendars narrow a buying window?'
subtitle: 'Use a full-year citrus entry as a starting point for a more local enquiry'
description: 'Inspect orange, lemon, peach and almond calendars in Timor-Leste, Equatorial Guinea, Jordan and Chile. Separate year-round coverage from narrow harvest dates.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '20:07:35'
authors: ['agricultureid-data']
tags: ['Citrus', 'Orchards', 'Harvest windows', 'Seasonality']
geographies: ['Timor-Leste', 'Equatorial Guinea', 'Jordan', 'Chile', 'Eritrea']
summary: 'An orange calendar can cover every month and still leave a buyer with no clue about the strongest week. Switching between coastal and upland records in Timor-Leste shows how to narrow the question and when to request additional evidence.'
keyPoints:
  [
    'The two selected orange windows in Timor-Leste share June 1 only.',
    'Removing full-year records changes the apparent lemon season in Equatorial Guinea.',
    'The selected Jordanian and Chilean peach calendars meet on December 1.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/08b0f6b24b2a86cde87f2f749576c25eae492c3c/data/calendars/fao.ts
    supports: 'Planting and harvest records for CHL003, ERI003, GNQ001, GNQ002, JOR001, JOR004, JOR005, JOR006, JOR007, TLS001, TLS003. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'orange-timor-leste-jordan-eritrea',
      'lemon-equatorial-guinea-chile-jordan',
      'peach-cherry-jordan-chile',
      'almond-apricot-chile-jordan',
      'orange-calendar',
      'lemon-calendar',
      'peach-calendar',
      'cherry-calendar',
      'almond-calendar',
      'apricot-calendar',
    ]
---

A buyer checking June oranges can obtain three answers from a calendar. June can be the end of one season, the beginning of another, or one month in a year-round entry. The distinction matters most when the order calls for a particular week.

## The first day of June

In Timor-Leste the North Coast Lowland record runs from May 1 to June 1. The Northern Upland record runs from June 1 to July 1. Their common period is a single date. The week of June 8 to 14 fits only the upland entry of the two.

| Orange reference               | Harvest dates shared with the north coast |
| ------------------------------ | ----------------------------------------: |
| Northern Upland, Timor-Leste   |                                         1 |
| Northern Jordan Valley, Jordan |                                        32 |
| Moist lowland, Eritrea         |                                        32 |

The last two rows return 32 because their harvest windows cover the whole year. Any other 32-day reference would produce the same result. This leaves the timing of the highest volumes open.

## A country can contain both patterns

For lemon in Equatorial Guinea the insular record runs from October through December. The continental record covers the entire year. Open the matrix for lemon and find the Equatorial Guinea row. October has two contributing records. January has one.

Exclude full-year periods and look again. October retains one entry, while January loses its only match. This tells the reader which source supplied the January result. It gives no basis for ruling out local January picking.

## When a buyer needs the next origin

The Northern Badia peach calendar in Jordan closes on December 1. The Mediterranean Chilean calendar opens that day. Jordan’s Northern Highlands peach window ends three months earlier, on September 1. A country label alone cannot identify the December handover.

Almond gives a different result. After the Chilean period closes March 31, the Jordanian Middle Highlands window starts June 15. The intervening 75 dates comprise April, May and the first fourteen days of June. Jordanian apricot records cover part of that gap, but an order for almonds still requires a separate source.

For the next enquiry, ask for a growing zone, a variety and the expected packout by week. Keep the date of the supplier update alongside the calendar source. The first helps establish current availability. The second explains why that zone was considered.

## Further reading

- [Can planting dates predict which crop comes off first?](/journal/data/planting-dates-and-harvest-order)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
