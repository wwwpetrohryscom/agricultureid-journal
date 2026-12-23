---
slug: 'spice-harvests-and-the-length-of-a-season'
title: 'The difference between six shared dates and a whole harvest'
subtitle: 'How to read short and long calendar windows when comparing herbs and vegetables'
description: 'Count shared harvest dates for cumin, coriander, ginger and leafy crops across zones in Egypt and Nepal, including two cardamom plantings with one harvest window.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
dateModified: '2026-12-23'
publishedTimeUtc: '18:27:56'
authors: ['agricultureid-data']
tags: ['cumin', 'coriander', 'ginger', 'cardamom', 'seasonality']
geographies:
  [
    'Egypt',
    'Nepal',
    'Bangladesh',
    'Cameroon',
    'Guinea',
    'Chile',
    'Tajikistan',
    'Morocco',
  ]
summary: 'The same 22 dates cover all of the Egyptian Delta coriander harvest and a small part of a much longer Terai window. Which record supplies the denominator changes what an overlap means.'
keyPoints:
  [
    'The Egyptian and Nepalese cumin entries meet from April 10 to 15.',
    'Ginger harvest dates in three zones coincide during the first half of December.',
    'Both hill cardamom seasons in Nepal share one harvest day with ginger.',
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
    supports: 'Planting and harvest records for BGD001, CHL002, CHL003, CMR002, EGY001, EGY007, GIN001, MAR002, NPL001, NPL002, TJK008. The date counts and comparisons are AgricultureID calculations.'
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
      'anise-caraway-egypt-bangladesh',
      'egypt-nepal-cumin-coriander',
      'ginger-cardamom-nepal-cameroon-guinea',
      'leafy-crops-chard-celery-chives',
      'anise-calendar',
      'caraway-calendar',
      'cumin-calendar',
      'coriander-calendar',
      'ginger-calendar',
      'cardamom-calendar',
      'swiss-chard-calendar',
      'celery-calendar',
      'chives-calendar',
      'rocket-calendar',
    ]
---

A customer asks a spice supplier whether the coriander season in Nepal covers the Egyptian Delta harvest. For the selected Terai record the answer is yes. Reverse the question and the answer changes. The Delta’s 22 harvest dates account for only about nine percent of the Terai interval.

## Choose a denominator before comparing crops

The Delta harvest runs from April 10 to May 1. In the Terai the source gives October 15 to June 15. Splitting at New Year gives 78 dates through December and 166 from January through June 15. All 22 Egyptian dates fit inside those 244 dates.

| Pair from the FAO records    | Shared harvest dates | Shorter window covered |
| ---------------------------- | -------------------: | ---------------------: |
| Delta and Terai coriander    |                   22 |               22 of 22 |
| Middle Egypt and Terai cumin |                    6 |                6 of 22 |
| Bangladesh and Delta anise   |                    0 |               0 of 106 |

The last comparison changes if the crop name changes. Delta caraway runs April 10 to May 1, sharing sixteen dates with the Bangladesh anise record. Checking the crop as well as the location avoids a misleading substitution.

## One start date and two possible endings

| Ginger zone      | Harvest period            |
| ---------------- | ------------------------- |
| Hills of Nepal   | October 15 to December 15 |
| Coastal Guinea   | November 20 to January 10 |
| Cameroon, CMR002 | December 1 to January 31  |

The last opening is December 1 in Cameroon. The first closing is December 15 in Nepal. That gives fifteen dates in all three zones. A buyer looking only at Nepal and Guinea would see 26.

In the same Nepalese hills, both cardamom entries show a September 15 to October 15 harvest. A second planting opens on the last day of that interval. Both records meet ginger on October 15. Counting the two meetings as two different days would overstate the time available.

## Test the rule on vegetables

All 91 dates of the Terai chard harvest fall inside the Chilean Mediterranean entry. For celery in Chile’s arid zone and Tajikistan’s central slopes, just 22 dates coincide. A harvest calendar counts calendar positions. Even complete coverage of a shorter window does not imply matching daily quantities.

These examples use inclusive endpoints, a 365-day year and zone entries updated between 2020 and 2025. Keep the two original windows alongside any percentage so the reader can see which question it answers.

## Calendar update

On December 23, 2026, we checked the FAO activity export against the local season records. The second Nepalese cardamom harvest dates previously left open in this article are now confirmed by the matching [FAO Crop Calendar entry](https://api-cropcalendar.apps.fao.org/). The counts above use the revised dates.

## Further reading

- [How a single date changes the grain harvest map](/journal/data/millet-quinoa-and-the-calendar-boundary)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
