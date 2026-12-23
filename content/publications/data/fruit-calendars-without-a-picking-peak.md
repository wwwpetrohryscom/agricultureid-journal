---
slug: 'fruit-calendars-without-a-picking-peak'
title: 'Which fruit calendars can narrow a buying season?'
subtitle: 'Separating the timing of fruit harvests from the availability of marketable supplies'
description: 'Read fruit harvest dates for pineapple, mandarin, olives and cashews across growing zones. Identify full-year coverage, missing operations and real seasonal gaps.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
dateModified: '2026-12-23'
publishedTimeUtc: '18:27:55'
authors: ['agricultureid-data']
tags: ['pineapple', 'mandarin', 'olive', 'cashew', 'fruit supply']
geographies:
  [
    'Liberia',
    'Equatorial Guinea',
    'Jordan',
    'Ethiopia',
    'Chile',
    'Zambia',
    'Kenya',
    'Bangladesh',
    'Pakistan',
    'Egypt',
  ]
summary: 'Pineapple records for two zones cover six whole months in total. A plantain record covers twelve. The longer entry offers less help to a buyer trying to select a collection week.'
keyPoints:
  [
    'The selected pineapple harvests leave two distinct gaps.',
    'A full-year entry can contain every date in a shorter harvest by definition.',
    'A missing planting entry can coexist with a dated harvest.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/b614201dbd2e502348d426fecee11a546b38e1a3/data/calendars/fao.ts
    supports: 'Planting and harvest records for BGD001, CHL003, EGY001, ETH001, GNQ002, JOR002, JOR004, KEN024, LBR001, LBR003, PAK014, ZMB003, ZMB004. The date counts and comparisons are AgricultureID calculations.'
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
      'harvest-calendar-explorer',
      'pineapple-plantain-liberia-equatorial-guinea',
      'mandarin-grapefruit-pear-harvests',
      'olive-and-cashew-chile-jordan-kenya-zambia',
      'bitter-gourd-eggplant-tomatillo',
      'pineapple-calendar',
      'plantain-calendar',
      'mandarin-calendar',
      'grapefruit-calendar',
      'pear-calendar',
      'olive-calendar',
      'cashew-calendar',
      'bitter-gourd-calendar',
      'scarlet-eggplant-calendar',
      'tomatillo-calendar',
    ]
---

A buyer planning a September pineapple shipment from two potential origins faces a useful warning in the FAO calendar. September is outside both of the selected harvest periods. That is a reason to check collection records before quoting a date. It does not rule out fruit from a different zone, stored supplies or a different harvest year.

## Where the six uncovered months fall

| Producing zone              | Pineapple harvest         | Dates |
| --------------------------- | ------------------------- | ----: |
| Liberia, Coastal Plains     | November 1 to February 28 |   120 |
| Equatorial Guinea, mainland | July 1 to August 31       |    62 |

The two windows occupy 182 dates and never coincide. The gaps run from March through June and from September through October. Liberia’s coastal plantain record fills every month on the chart. The entry cannot establish equal quantities in those months or reveal a peak.

## An overlap can repeat the shorter row exactly

The three selected mandarin entries for Jordan, Ethiopia and Equatorial Guinea each span the full year. Adding Middle Jordan Valley grapefruit gives the same answer. By contrast, pears in Jordan’s Northern Highlands have a specific June 1 to July 1 interval. A comparison with any of the broad citrus records simply reproduces those 31 dates.

| Comparison                 | Shared harvest dates | Limiting record             |
| -------------------------- | -------------------: | --------------------------- |
| Olive in Chile and Jordan  |                  123 | Chile, May to August        |
| Cashew in Zambia and Kenya |                   92 | Zambia, October to December |

The selected Zambian cashew entry has no planting dates. This leaves planting overlap unknown even though harvest overlap can be counted. Crop calendars preserve both operations separately for exactly this reason.

## A useful counterexample at the packhouse

In Bangladesh’s BGD001 zone, bitter gourd harvest occupies June 20 to August 20. The Pakistan PAK014 record contains all 62 of those dates without spanning an entire year. That finding places an upper and a lower bound on both origins, something the broad mandarin records cannot do.

The Egyptian Delta’s second tomatillo harvest runs from November 1 to February 28, entirely outside that bitter gourd window. The tomatillo planting period, January 20 to July 15, shares 29 dates with the Bangladesh planting. Even a month of simultaneous field preparation would tell a packhouse little about the timing of arrivals.

For a supply decision, follow the regional records with dated deliveries, grades, rejection rates and transit times. The source rows here carry updates from 2020 through 2025. They are a starting point for those enquiries.

## Calendar update

On December 23, 2026, we checked the FAO activity export against the local season records. The second Egyptian tomatillo planting dates previously left open in this article are now confirmed by the matching [FAO Crop Calendar entry](https://api-cropcalendar.apps.fao.org/). The counts above use the revised dates.

## Further reading

- [When the same planting dates lead to different harvests](/journal/data/planting-matches-and-harvest-gaps)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
