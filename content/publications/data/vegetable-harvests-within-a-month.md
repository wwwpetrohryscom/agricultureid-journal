---
slug: 'vegetable-harvests-within-a-month'
title: 'How many harvest days can a single month hide?'
subtitle: 'The January handover between pumpkin and cucumber in Chile lasts one date'
description: 'Compare vegetable harvests in Chile, Azerbaijan and Bolivia. See why a match in the same month can mean one day or a continuous run of several weeks.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '20:07:38'
authors: ['agricultureid-data']
tags: ['Vegetables', 'Harvest dates', 'Seasonality', 'Crop calendars']
geographies:
  [
    'Chile',
    'Azerbaijan',
    'Bolivia',
    'Bangladesh',
    'Colombia',
    'Algeria',
    'Egypt',
    'Côte d’Ivoire',
  ]
summary: 'The Chilean pumpkin and cucumber calendars both include January. A buyer looking for a full week when both are in harvest would come up six days short. Three other vegetable comparisons show when the month view is enough and when to open a local record.'
keyPoints:
  [
    'Two January windows meet only on the 15th in Mediterranean Chile.',
    'In Azerbaijan the selected pumpkin and cucumber harvests coincide for eleven days.',
    'The two May lettuce records share 27 dates even though only one covers May in full.',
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
    supports: 'Planting and harvest records for AZE004, BGD001, BOL001, CHL002, CHL003, CIV001, CMR001, COL003, DJI001, DZA001, EGY001. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'carrot-beetroot-azerbaijan-bangladesh-bolivia',
      'onion-garlic-bolivia-chile-colombia-algeria',
      'pumpkin-cucumber-chile-azerbaijan-cameroon',
      'lettuce-radish-leek-may-harvest',
      'carrot-calendar',
      'beetroot-calendar',
      'onion-calendar',
      'garlic-calendar',
      'pumpkin-calendar',
      'cucumber-calendar',
      'lettuce-calendar',
      'radish-calendar',
      'leek-calendar',
    ]
---

Imagine arranging a mixed load of pumpkin and cucumber for the second half of January. Both crops appear in the January harvest column for Chile. To find out whether there is time to organise two collections a week apart, open the rows for the Mediterranean zone.

## What fits inside a cell

The first pumpkin season in CHL003 ends January 15. Cucumber begins January 15. A calendar that counts the first and last date includes the 15th twice, once in each crop, and the intersection contains exactly one date.

| Zone               | Pumpkin harvest  | Cucumber harvest | Common dates |
| ------------------ | ---------------- | ---------------- | ------------ |
| Chile, CHL003      | Oct 15 to Jan 15 | Jan 15 to Feb 15 | Jan 15       |
| Azerbaijan, AZE004 | Jul 5 to 25      | May 30 to Jul 15 | Jul 5 to 15  |

In the Azerbaijani example a pair of dates seven days apart, July 6 and 13, fits inside both periods. The eleven-day overlap comes from the first cucumber season. Passing this calendar check still leaves picking volume and collection arrangements to confirm with both growers.

## How to choose a reference week

For a buyer comparing lettuce origins, the Chilean arid zone covers all of May. In the Guinean zone of Côte d’Ivoire the season opens May 5. A seven-day period starting May 1 fails the second test. Move it to May 5 and both periods cover every requested date.

The crop matters as much as the zone. In Egypt’s Delta, leek closes on April 30, while the radish period continues through June. A regional vegetable calendar that combined those crops would obscure the change.

## Test a whole month separately

Bolivian Altiplano carrot and onion both cover February and March. The carrot calendar for Bangladesh’s Old Himalayan Piedmont Plain also includes all 59 dates. The first Mediterranean onion season in Chile covers just February 15 through March 15. That gives 29 common dates with the Altiplano onion record.

Garlic has an even shorter intersection. The first Andina record in Colombia and the selected Algerian coastal record coincide for February 20 through 28. Use the same rule for each comparison. Take the later opening date and the earlier closing date after accounting for any turn of the year. Include both endpoints.

For a reproducible enquiry, save the two zone codes, season labels and requested week with the calendar export. Ask each supplier which days they can actually pack. The periods above describe usual field activity across a zone. Stored produce can follow a different timetable.

## Further reading

- [When does a December harvest continue into January?](/journal/data/pulse-calendars-and-the-year-boundary)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
