---
slug: 'brassica-harvests-at-the-edges-of-a-month'
title: 'What a one-day cabbage harvest overlap reveals'
subtitle: 'August 15 is a closing date in one cabbage zone and an opening date in another'
description: 'Compare cabbage harvests in Chile and Cameroon. Check single-day dates, cross-year turnip windows and the five-day difference between two Cabo Verde crops.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '22:28:20'
authors: ['agricultureid-data']
tags: ['Brassicas', 'Cabbage', 'Crop calendars', 'Harvest dates']
geographies:
  ['Chile', 'Cameroon', 'Nepal', 'Cabo Verde', 'Kenya', 'Uganda', 'Azerbaijan']
summary: 'A shared month can shrink to a single date. Cabbage in Chile and Cameroon shows how to check both boundaries, while a Nepalese Brussels sprouts record raises a different question about dates that are identical.'
keyPoints:
  [
    'The selected Chilean and Cameroonian cabbage harvests meet on August 15.',
    'One hill record in Nepal gives January 15 for both harvest endpoints.',
    'Cabo Verde broccoli begins five days before cauliflower in the same zone.',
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
    supports: 'Planting and harvest records for AZE004, BGD001, CHL003, CMR001, COL003, CPV002, EGY001, KEN003, KEN018, LBR001, NPL001, NPL002, UGA001. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'global-harvest-availability-explorer',
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'cabbage-brussels-sprouts-chile-cameroon-nepal',
      'broccoli-cauliflower-cabo-verde-bangladesh-colombia',
      'kale-pak-choi-liberia-kenya-uganda',
      'turnip-cabo-verde-cameroon-azerbaijan',
      'cabbage-calendar',
      'brussels-sprouts-calendar',
      'broccoli-calendar',
      'cauliflower-calendar',
      'kale-calendar',
      'pak-choi-calendar',
      'turnip-calendar',
    ]
---

## Three ways to ask about August

A grower comparing cabbage seasons sees August highlighted for Mediterranean Chile and for Cameroon’s Sudano-Sahelian zone. The Chilean harvest runs from January 15 to August 15. In Cameroon it runs from August 15 to September 1. A request for either half of the month needs a more precise answer.

| Dates requested | Chile CHL003 | Cameroon CMR001 |
| --------------- | ------------ | --------------- |
| August 1–14     | 14 days      | 0 days          |
| August 15       | 1 day        | 1 day           |
| August 16–31    | 0 days       | 16 days         |

The two periods together cover August. Separately, neither contains the full month. A grower who wants to observe both at harvest faces a very narrow opportunity even before checking local conditions.

## Distinguish a shared date from a single-date record

One Nepalese hill entry for Brussels sprouts gives January 15 as both the opening and closing date. The calendar retains that one reported date. How many days picking actually took remains an open question. In the Terai another entry starts February 15. Combining the two into a continuous Nepalese season would fill 30 intervening dates without support from either row.

A similar boundary occurs between different leafy crops. In Kenya’s KEN018 the first pak choi harvest ends June 15. Kale in Uganda’s Karamoja begins June 15. To compare kale with kale, use Kenya’s KEN003 instead. That window contains the entire 46-day Karamoja interval.

## Look for the first date that differs

In Cabo Verde’s CPV002, broccoli and cauliflower share November 1 through December 1 for planting. Broccoli harvest opens January 5 and cauliflower opens January 10. They close together April 10. A visit during January 5 through 9 would fall inside the broccoli period alone.

Turnip in the same zone presents the reverse challenge. A single November 10 to June 10 harvest intersects an Azerbaijani period in November and a Cameroonian period in April through June. Retaining the local record across New Year makes both comparisons possible.

## Further reading

- [How far can a fruit and vegetable calendar take a buyer?](/journal/data/fresh-produce-harvests-and-missing-dates)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
