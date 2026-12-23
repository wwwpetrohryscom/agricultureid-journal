---
slug: 'second-seasons-in-taro-and-pulses'
title: 'Which season belongs in a taro or pulse comparison?'
subtitle: 'Reading repeated records without filling the gaps between them'
description: 'Compare taro and lablab harvests across repeated FAO seasons. Check how a second entry changes the result in Bangladesh, Cameroon, Myanmar and Kenya.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '19:28:17'
authors: ['agricultureid-data']
tags: ['Taro', 'Lablab', 'Grass pea', 'Crop calendars']
geographies:
  [
    'Bangladesh',
    'Cameroon',
    'Nepal',
    'Myanmar',
    'Kenya',
    'Cabo Verde',
    'Ethiopia',
    'Pakistan',
  ]
summary: 'Two taro seasons on one plain in Bangladesh give opposite results against Cameroon. Kenya’s lablab records show how a year boundary can change the calculation again.'
keyPoints:
  [
    'The later Bangladesh taro harvest shares 60 dates with Cameroon.',
    'The two Kenyan lablab harvests give 29 and zero common days with Bago.',
    'A single recorded season limits what can be inferred for a country.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/46c8641ce3198ea429e09c5e3f4315524c42f9b5/data/calendars/fao.ts
    supports: 'Planting and harvest records for BGD001, CMR003, CPV001, ETH003, ETH004, KEN015, MMR001, MMR002, NPL001, NPL002, PAK017. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'taro-bangladesh-cameroon-nepal',
      'lablab-kenya-myanmar-cabo-verde',
      'grass-pea-nepal-ethiopia-guar-pakistan',
      'taro-calendar',
      'lablab-calendar',
      'rice-bean-calendar',
      'grass-pea-calendar',
      'guar-calendar',
    ]
---

The first row of a crop calendar is a poor default when two seasons share a place name. On the Old Himalayan Piedmont Plain in Bangladesh, choosing the first taro row gives a perfect planting match with the selected Cameroon record. Choosing the other row produces the only harvest overlap.

## Two different comparisons on the same plain

Use the CMR003 entry in Cameroon as a reference. It lists planting from March 1 to April 30 and harvesting from September 1 to December 31. The Bangladesh entries both carry the code BGD001.

| Bangladesh taro harvest | Shared planting days | Shared harvest days |
| ----------------------- | -------------------: | ------------------: |
| May 15 to June 15       |                   61 |                   0 |
| August 1 to October 30  |                    0 |                  60 |

The second intersection contains 30 September dates and 30 October dates. Counting all of October would add a day. Combining the first planting period with the second harvest period would be a bigger error. That composite record would appear to match both activities even though neither source row does.

Nepal offers a useful check. Its hill harvest runs from August 15 to September 15. All 32 dates fit the longer Bangladesh interval. The Terai harvest begins November 15 and shares none of its dates with that interval.

## Crossing January in a pulse calendar

Lablab in Myanmar’s Bago record is harvested from January 1 to February 28. Compare those 59 dates with three alternatives on the same recurring 365-day calendar.

| Lablab record               | Harvest                    | Shared dates |
| --------------------------- | -------------------------- | -----------: |
| Cabo Verde, arid lowlands   | December 15 to February 28 |           59 |
| Kenya, KEN015, first entry  | January 31 to March 1      |           29 |
| Kenya, KEN015, second entry | June 30 to August 1        |            0 |

December belongs to the Cabo Verde window even though the comparison starts in January. In Kenya the single January date counts alongside all 28 days of February. Keeping only the names of the months would overstate that intersection.

## What to do when a second record is missing

The selected sub-moist grass pea record in Ethiopia shares 16 December dates with Nepal’s Terai. Another Ethiopian entry closes in August. Both answers deserve to be visible. By contrast, the available guar calendar has one entry for Southern Punjab in Pakistan. It can support a dated comparison with a different crop, but it cannot establish how much guar timing varies within Pakistan.

A useful spreadsheet keeps one row per crop, zone and season. Save the original record link with it. Anyone revisiting the comparison can then tell whether a different result came from a changed source or simply a different season.

## Further reading

- [What a year-round fruit harvest can tell a buyer](/journal/data/tropical-fruit-harvest-calendar-coverage)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
