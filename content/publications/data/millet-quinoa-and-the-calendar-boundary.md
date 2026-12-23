---
slug: 'millet-quinoa-and-the-calendar-boundary'
title: 'How a single date changes the grain harvest map'
subtitle: 'The difference between a shared month, a single common date and consecutive harvests'
description: 'Compare millet, fonio, teff, quinoa and triticale dates across growing zones. See how February 28 and May 31 can change the interpretation of a harvest map.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '18:27:57'
authors: ['agricultureid-data']
tags: ['millet', 'quinoa', 'teff', 'fonio', 'triticale', 'harvest']
geographies:
  [
    'Bangladesh',
    'Mozambique',
    'Sri Lanka',
    'Zimbabwe',
    'Senegal',
    'Mali',
    'Eritrea',
    'Ethiopia',
    'Chile',
    'Bolivia',
    'Nepal',
    'Morocco',
    'Algeria',
    'Tunisia',
    'North Korea',
  ]
summary: 'Two foxtail millet records both include February. A closer look at the endpoints leaves just one shared date. Consecutive quinoa seasons in Bolivia leave none, even though no day separates them.'
keyPoints:
  [
    'February 28 belongs to both foxtail millet harvest windows.',
    'Four African fonio and teff records have six October dates in common.',
    'The two Bolivian quinoa entries join at the change of month.',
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
    supports: 'Planting and harvest records for BGD001, BOL001, CHL003, DZA005, ERI001, ETH006, LKA002, MAR002, MLI004, MOZ0R5, NPL001, NPL002, PRK003, SEN005, TUN001, ZWE004. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'harvest-calendar-explorer',
      'finger-and-foxtail-millet',
      'west-and-east-africa-fonio-teff',
      'andean-quinoa-nepal-buckwheat',
      'triticale-clover-spring-harvests',
      'foxtail-millet-calendar',
      'finger-millet-calendar',
      'fonio-calendar',
      'teff-calendar',
      'quinoa-calendar',
      'buckwheat-calendar',
      'triticale-calendar',
      'red-clover-calendar',
      'white-clover-calendar',
    ]
---

Draw a February square on a grain calendar and colour it for foxtail millet in Bangladesh and Mozambique. The result suggests a whole month of competition for buyers. Put the FAO dates back in and the common period contracts to a single day.

## Start with the two edges

In Mozambique’s R5 zone the harvest runs from January 1 to February 28. In the BGD001 zone of Bangladesh it begins on February 28 and closes March 25. On a 365-day reference year the earlier finish and later start coincide. Counting both endpoints gives one shared date.

| Grain and selected zones                  | Shared planting dates | Shared harvest dates |
| ----------------------------------------- | --------------------: | -------------------: |
| Foxtail millet, Mozambique and Bangladesh |                    16 |                    1 |
| Finger millet, Sri Lanka and Zimbabwe     |                     8 |                    0 |
| Fonio, Senegal and Mali                   |                    30 |                   50 |
| Teff, Eritrea and Ethiopia                |                     0 |                   16 |

The two millet pairs share part of their planting periods. Only one shares a harvest date. Teff reverses the pattern. Inferring one operation from the other would give the wrong answer in both directions.

## How long would a four-way overlap last?

The Senegalese fonio window ends October 20. The Eritrean highland teff window starts October 15. Both Mali’s fonio and Ethiopia’s teff include the intervening stretch. The four records share six dates, despite the much longer pairwise counts above.

| Quinoa record              | Harvest opens | Harvest closes |
| -------------------------- | ------------- | -------------- |
| Chile, Mediterranean       | March 1       | March 31       |
| Bolivia, Altiplano, first  | April 1       | May 31         |
| Bolivia, Altiplano, second | June 1        | June 30        |

The three quinoa periods fit together for 122 dates with no double counting. Nepal’s sweet buckwheat in the hills and Terai works differently. Their windows share 32 dates across New Year. Adding the lengths would count that interval twice.

## A practical check before scheduling

The Tunisian and Algerian triticale records share June 20 through 30. Both eastern coastal clover entries in North Korea also include those dates. A calendar can identify the coincidence. It cannot tell a mill how much grain arrives, or a farm how often it cuts clover.

Use the zone code and season number to reproduce each calculation. The records span updates from 2020 through 2025, so coincident dates describe recurring patterns across source editions. A claim about simultaneous deliveries in a particular year needs dated shipment records.

## Further reading

- [The difference between six shared dates and a whole harvest](/journal/data/spice-harvests-and-the-length-of-a-season)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
