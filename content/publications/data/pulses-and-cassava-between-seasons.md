---
slug: 'pulses-and-cassava-between-seasons'
title: 'How to spot a gap between two pulse harvests'
subtitle: 'A 27-day break in two Bangladesh records illustrates why the choice of zone matters'
description: 'Count the days between lentil and chickpea harvests in Bangladesh, then compare beans, groundnuts and cassava across local growing zones.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '22:28:21'
authors: ['agricultureid-data']
tags: ['Pulses', 'Cassava', 'Harvest gaps', 'Regional calendars']
geographies:
  [
    'Bangladesh',
    'Algeria',
    'Cabo Verde',
    'Nepal',
    'Bolivia',
    'Cameroon',
    'Côte d’Ivoire',
  ]
summary: 'A late February close and a late March opening leave 27 dates between two pulse harvests. Keeping the floodplain codes attached changes what that interval can tell a reader about local supply.'
keyPoints:
  [
    'The two Bangladesh pulse records refer to different floodplains.',
    'The selected coastal Algerian chickpea and lentil harvests share all of June.',
    'A three-zone cassava comparison gives one complete month in common.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/f7f939f88a9f83d1232482e8dab1413c716a9c92/data/calendars/fao.ts
    supports: 'Planting and harvest records for AZE001, AZE002, BDI001, BGD010, BGD012, BGD019, BOL002, BOL003, CIV001, CMR002, COL003, CPV004, DZA001, KGZ001, NPL001, NPL002. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'chickpea-lentil-algeria-bangladesh-azerbaijan',
      'dry-pea-groundnut-bangladesh-bolivia-burundi',
      'lima-common-bean-kyrgyzstan-nepal-cabo-verde',
      'cassava-cameroon-bolivia-cote-divoire',
      'chickpea-calendar',
      'lentil-calendar',
      'pea-calendar',
      'groundnut-calendar',
      'lima-bean-calendar',
      'common-bean-calendar',
      'cassava-calendar',
    ]
---

## Count the dates on either side of March 1

In Bangladesh, one lentil harvest ends on February 25 and a chickpea harvest opens on March 25. On the 365-day calendar there are three February dates left after the close and 24 March dates before the opening. The 27 days between them exclude both endpoints.

| Crop      | Bangladesh zone | Harvest             |
| --------- | --------------- | ------------------- |
| Lentil    | BGD010          | February 15–25      |
| Chickpea  | BGD012          | March 25–April 15   |
| Dry pea   | BGD012          | January 15–April 14 |
| Groundnut | BGD019          | March 10–April 10   |

The zone codes immediately narrow the claim. The first pair describes two different floodplains. Even within this small sample, the dry pea row contains every day of the apparent break. A claim about a shortage of pulses in Bangladesh would need evidence on production, stocks and movements between districts.

## Keep the zone constant

Use the two BGD012 rows instead. Dry pea is already in harvest when chickpea opens. March 25 through April 14 gives 21 shared dates, with April 15 left to chickpea alone. In coastal Algeria, a different pairing of lentil and chickpea shares June 1 through 30.

For a cross-year test, the Cabo Verde lima bean entry opens November 15 and closes February 10. Nepal’s Terai dry common bean entry contains all 88 days. A comparison that stopped in December would lose 41 of them. These are separate bean types, an important distinction for a buyer working to a specification.

## Test a three-way overlap

Take cassava as a separate exercise. In the Bolivian plains, harvest starts February 1. The selected Cameroonian period ends March 28. Côte d’Ivoire’s Guinean zone covers both dates and everything between them.

The latest opening and earliest closing here give 56 common dates. Only February fits in full. For a two-month enquiry, record the missing March 29 to 31 explicitly. Those three days identify the follow-up question to put to the local contact. A colour on a monthly calendar cannot answer it.

## Further reading

- [Which grain harvests cover a whole week in July?](/journal/data/grain-harvests-for-a-specific-week)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
