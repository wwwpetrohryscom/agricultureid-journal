---
slug: 'grain-harvests-between-origins'
title: 'How long is the gap between two grain harvests?'
subtitle: 'The last day of the month can decide whether two grain harvests meet'
description: 'Compare maize, rice, sorghum and bread wheat harvests across eight countries. Count uncovered dates at month boundaries and across the end of the year.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '23:18:47'
authors: ['agricultureid-data']
tags: ['Grain', 'Maize', 'Rice', 'Harvest planning']
geographies:
  [
    'Colombia',
    'Zimbabwe',
    'Egypt',
    'Pakistan',
    'Eritrea',
    'Djibouti',
    'Nepal',
    'Jordan',
  ]
summary: 'When the Colombian maize season closes, a Zimbabwean period starts the next day. A similar-looking switch between two sorghum harvests leaves December 31 uncovered. Four comparisons show how to count the difference.'
keyPoints:
  [
    'The selected maize periods cover November through June without a gap.',
    'The sorghum pair leaves a single day between the two harvests.',
    'Nepal and Jordan share 32 planting days for bread wheat but no harvest dates.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/c6541c0e30dd298c4cbef8f367ad136313df8d14/data/calendars/fao.ts
    supports: 'Planting and harvest records for COL002, DJI001, EGY007, ERI003, JOR002, NPL002, PAK004, ZWE006. The date counts and comparisons are AgricultureID calculations.'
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
      'global-crop-supply-calendar',
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'maize-colombia-zimbabwe',
      'rice-egypt-pakistan',
      'sorghum-eritrea-djibouti',
      'bread-wheat-nepal-jordan',
      'maize-calendar',
      'rice-calendar',
      'sorghum-calendar',
      'wheat-calendar',
    ]
---

## A mill asks about the last week of February

Suppose a mill wants to check harvest activity from February 26 to March 4. In Colombia the second COL002 maize record ends February 28. Zimbabwe’s ZWE006 starts March 1. Three dates belong to the first period and four to the second. A single supplier offering to cover the week would still have to explain where the grain comes from.

The Colombian harvest is one of the dates confirmed by checking individual FAO seasons. The summary table and the detailed records serve different purposes. A period that appears once in an activity column can belong to more than one local season.

## Count the dates strictly between the endpoints

| Grain       | First close           | Next opening        | Dates between |
| ----------- | --------------------- | ------------------- | ------------- |
| Maize       | Colombia, February 28 | Zimbabwe, March 1   | 0             |
| Rice        | Egypt, September 30   | Pakistan, October 7 | 6             |
| Sorghum     | Eritrea, December 30  | Djibouti, January 1 | 1             |
| Bread wheat | Nepal, April 15       | Jordan, May 1       | 15            |

The sorghum example is easy to misread. The next opening falls in January and the first period includes December. But a call about December 31 finds neither of these harvests active. The rice example leaves October 1 to 6 outside the pair. October 7 is already covered.

## Hold the operation constant

For bread wheat the selected Nepalese and Jordanian planting periods agree from October 15 through November 15. Looking at planting alone would suggest simultaneous field work in autumn. At harvest, Nepal’s hill record ends halfway through April. The Jordanian entry starts in May.

Use the Global Crop Supply Calendar to compare the wider set of zones in each country. The table above deliberately holds the selection to two local records per grain. Other zones can shorten a gap. Keep the two scopes separate when asking a mill about storage, moisture and delivery. All calculations use a recurring year with February 28 as its final February date.

## Further reading

- [How many harvest days do four sunflower zones cover?](/journal/data/oilseed-harvests-counting-days-once)
- [Compare the same day-by-day test for two vegetable origins](/journal/data/fresh-vegetables-two-origin-harvest-calendar)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
