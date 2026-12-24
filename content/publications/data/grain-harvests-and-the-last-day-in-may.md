---
slug: 'grain-harvests-and-the-last-day-in-may'
title: 'Which grain harvest needs four countries to keep every date?'
subtitle: 'The one day Mali adds to a two-country sorghum calendar and the month Bolivia adds to barley'
description: 'Compare the smallest groups that keep all recorded barley, wheat, rice and sorghum harvest dates. See where a one-day break changes the result.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '11:59:53'
authors: ['agricultureid-data']
tags: ['Barley', 'Rice', 'Sorghum', 'Bread wheat', 'Harvest diversification']
geographies:
  [
    'Bolivia',
    'Chile',
    'Ecuador',
    'Uganda',
    'Mauritania',
    'Malawi',
    'Ethiopia',
    'Liberia',
    'Mali',
    'Madagascar',
    'Chad',
  ]
summary: 'In four small grain comparisons, barley needs every country to preserve its calendar. The best two-country sorghum combination misses just one date, May 31.'
keyPoints:
  [
    'Bolivia adds all of March to three other barley origins.',
    'Liberia covers the nine rice dates between Ecuador and Ethiopia.',
    'The two-country wheat calendar is complete within this group even with 142 days open.',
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
    supports: 'Planting and harvest records for BOL001, BOL002, CHL003, CHL004, ECU001, ECU002, ETH004, ETH005, LBR003, MDG010, MLI002, MLI004, MLI005, MRT002, MRT003, MWI001, MWI003, TCD001, TCD002, UGA010. The date counts and comparisons are AgricultureID calculations.'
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
      'barley-four-origins-bolivia-chile-ecuador-uganda',
      'wheat-mauritania-uganda-and-two-backups',
      'rice-liberia-nine-days-in-august',
      'sorghum-mali-and-the-may-boundary',
      'barley-calendar',
      'wheat-calendar',
      'rice-calendar',
      'sorghum-calendar',
    ]
---

## A field visit on May 31

Move a sorghum field visit from May 30 to May 31. In a calendar built from Madagascar and Chad, the first date falls inside a recorded harvest. The second falls in a break that lasts until August 15. Mali changes the answer for exactly one day of that break. Its harvest ends on May 31.

That small difference makes the group a useful test of what counts as a sufficient calendar. If the task is to retain at least 90 percent of the dates represented in four countries, Madagascar and Chad easily pass. They have 244 of 245 days. If every date matters, they need Mali. Malawi, whose final date is May 1, cannot fill that particular opening.

## What the fourth country contributes

| Grain       | Four origins | Longest pair | Fewest countries keeping every date |
| ----------- | -----------: | -----------: | ----------------------------------: |
| Barley      |          337 |          259 |                                   4 |
| Bread wheat |          223 |          223 |                                   2 |
| Rice        |          277 |          268 |                                   3 |
| Sorghum     |          245 |          244 |                                   3 |

Barley is the only group here where every possible omission costs dates. Bolivia contributes a short December harvest which coincides with Chile and Uganda. The decisive Bolivian record is in a different zone. It supplies every day in March between Chile’s January close and Ecuador’s April opening. Without Bolivia the group still has 306 dates, the most any three of these countries can keep.

In rice, Ecuador finishes one season on August 15. Ethiopia starts August 25. Liberia’s July and August window reaches across the nine dates in between. Mali also contributes dates to the four-country calendar, but its opening on September 1 comes after this handover.

Bread wheat goes the other way. Mauritania and Uganda together already have every date from the four countries. Ecuador and Malawi both overlap Uganda. They give a visitor other choices between July 22 and September 30, when all three have a recorded harvest.

## Keep the denominator visible

For the wheat example, keeping every date means keeping 223. A year still has 142 other dates. For barley the corresponding break is February, just 28 days. An annual coverage target and a target expressed as a share of the selected calendar answer different questions.

We tested all 15 nonempty country combinations in each group against the same local FAO records. Each country counts once on a given day. The calculation uses both endpoints, a 365-day year and seasonal records only. Dates are customary harvest windows. Anyone planning a visit still needs to check the farm and the current season.

## Further reading

- [Which country carries the most grain harvest dates?](/journal/data/grain-harvest-concentration-and-the-ninth-day)
- [Which vegetable dates survive any two country losses?](/journal/data/vegetable-harvests-when-two-origins-drop-out)

- [How much of a full oilseed year has three harvest origins?](/journal/data/oilseed-harvests-and-three-country-overlap)
- [Which grain harvest dates survive a change of origin?](/journal/data/grain-harvest-dates-a-replacement-cannot-recover)
- [Which grain harvest gaps survive a third origin?](/journal/data/grain-calendar-gaps-after-a-third-origin)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
