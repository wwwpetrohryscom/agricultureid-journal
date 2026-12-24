---
slug: 'grain-harvest-concentration-and-the-ninth-day'
title: 'Which country carries the most grain harvest dates?'
subtitle: 'The nine dates Egypt adds to rice and the 92 dates Myanmar shares in sorghum'
description: 'Compare the harvest shares of four countries each for rice, sorghum, barley and bread wheat. See how a short window can connect two longer seasons.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-24'
publishedTimeUtc: '16:06:35'
authors: ['agricultureid-data']
tags: ['Rice', 'Sorghum', 'Barley', 'Bread wheat', 'Harvest concentration']
geographies:
  [
    'Chile',
    'Ecuador',
    'Tanzania',
    'Uganda',
    'Burundi',
    'Mali',
    'Timor-Leste',
    'Egypt, Arab Rep.',
    'Ethiopia',
    'Bolivia',
    'Madagascar',
    'Myanmar',
    'Chad',
  ]
summary: 'Egypt alone covers nine August rice dates. Myanmar covers 92 sorghum dates and shares them all. Both spread calendar coverage across more countries.'
keyPoints:
  [
    'Egypt bridges the rice harvests of Ecuador and Ethiopia from August 16 to 24.',
    'Uganda accounts for 60.9% of the bread wheat dates after dividing overlaps equally.',
    'Removing Myanmar keeps the sorghum calendar intact but increases concentration.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/91923fc40326464c81d87687a5ee02cf594c8191/data/calendars/fao.ts
    supports: 'Planting and harvest records for BDI003, BOL003, CHL003, CHL004, ECU001, ECU002, EGY007, ETH004, ETH005, MDG010, MLI002, MLI005, MMR002, MMR005, TCD001, TCD002, TLS003, TZA001, UGA010. The date counts and comparisons are AgricultureID calculations.'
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
      'global-crop-supply-concentration-explorer',
      'global-crop-supply-diversification-explorer',
      'global-crop-supply-resilience-explorer',
      'global-crop-supply-gap-explorer',
      'global-crop-supply-calendar',
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'barley-concentration-uganda-ecuador-chile-tanzania',
      'wheat-concentration-uganda-mali-burundi-timor-leste',
      'rice-concentration-ecuador-ethiopia-egypt-chile',
      'sorghum-concentration-madagascar-bolivia-chad-myanmar',
      'barley-calendar',
      'wheat-calendar',
      'rice-calendar',
      'sorghum-calendar',
    ]
---

## A nine-day opening in rice

Start with a rice calendar for Chile, Ecuador and Ethiopia. A field researcher looking for an August harvest can use Ecuador through the 15th and Ethiopia from the 25th. The nine dates in between fall outside all three countries. Adding Egypt fills them.

Egypt has a 61-day harvest from August 1 to September 30. For the first 15 days it shares the calendar with Ecuador. From August 25 onward it shares with Ethiopia for 37 days. Count half a day for each shared date and a whole day for each of the nine dates in between. Egypt receives 35 days out of 307, or 11.4%.

## Who carries the largest share?

| Grain       | Covered days | Largest share    | Days with this country alone | Index |
| ----------- | -----------: | ---------------- | ---------------------------: | ----: |
| Barley      |          306 | Uganda 42.6%     |                           92 | 3,527 |
| Bread wheat |          280 | Uganda 60.9%     |                          162 | 4,613 |
| Rice        |          307 | Ecuador 52.9%    |                          139 | 3,693 |
| Sorghum     |          346 | Madagascar 39.3% |                          136 | 2,848 |

Uganda leads two groups. In barley it overlaps Ecuador for 32 days and Chile for 45, from November 1 through December 15. In wheat it shares just 17 dates with Burundi. A second wheat season in Mali gives the group much of its early coverage. Remove Mali and the remaining harvests cover 206 dates, with the index rising to 7,039.

Myanmar offers another way to spread the work of a field survey. Its entire October to December sorghum window coincides with Chad and then Bolivia. A researcher gains an alternative location on 92 days without adding a single date. The index falls from 3,388 to 2,848.

## Reconstruct the calculation

Open each four-country comparison below to see the FAO zones and seasons used. Merge each country’s local harvests on a recurring 365-day year, include both endpoints and leave out individual full-year records. Split each covered date equally among the countries active that day. Square each unrounded percentage share and add the results to reproduce the index.

The groups differ by crop. These shares describe the selected harvest calendars. To plan actual visits, confirm local timing and field access for the year in question.

## Further reading

- [Why a lower oilseed concentration score can hide a shorter year](/journal/data/oilseeds-and-the-cost-of-a-lower-index)
- [Which grain harvest needs four countries to keep every date?](/journal/data/grain-harvests-and-the-last-day-in-may)
- [Which grain harvest dates survive a change of origin?](/journal/data/grain-harvest-dates-a-replacement-cannot-recover)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
