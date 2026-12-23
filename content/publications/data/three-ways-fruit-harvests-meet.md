---
slug: 'three-ways-fruit-harvests-meet'
title: 'Fruit harvests that meet, overlap or finish in reverse order'
subtitle: 'Why adjacent dates, shared endpoints and reversed starts matter for fruit collection'
description: 'Compare mango harvests in Equatorial Guinea, guava and pomegranate in Jordan, and highland and lowland hazelnuts in Eritrea using dated FAO zone records.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '17:51:19'
authors: ['agricultureid-data']
tags: ['fruit', 'mango', 'guava', 'pomegranate', 'hazelnut', 'harvest']
geographies: ['Equatorial Guinea', 'Jordan', 'Eritrea']
summary: 'The mainland mango season opens the day after the island window closes. In Jordan, two fruit harvests finish together. In Eritrea, the later hazelnut planting zone has the earlier harvest.'
keyPoints:
  [
    'The two mango windows span 153 consecutive dates without overlap.',
    'Northern Highland guava starts 16 days before pomegranate.',
    'Lowland hazelnut harvest in Eritrea opens 21 days ahead of the highland window.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/0ad5dbac1af2e8f9740fc5f6bd55dd7e2553b8b4/data/calendars/fao.ts
    supports: 'Planting and harvest records for ERI001, ERI003, GNQ001, GNQ002, JOR004. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'jordan-highland-fruit',
      'eritrea-hazelnut-highland-lowland',
      'equatorial-guinea-mango',
      'guava-calendar',
      'pomegranate-calendar',
      'fig-calendar',
      'hazelnut-calendar',
      'mango-calendar',
    ]
---

A produce buyer looking at an April to August mango season in Equatorial Guinea could easily miss a change of origin on June 1. The FAO calendar reaches that five-month span by placing two regional records side by side. Neither one covers all five months.

## An adjacent pair of mango harvests

| Zone               | Harvest period      | Dates inclusive |
| ------------------ | ------------------- | --------------: |
| Insular region     | April 1 to May 31   |              61 |
| Continental region | June 1 to August 31 |              92 |

The last island date immediately precedes the first mainland date. Together the intervals occupy 153 consecutive positions on a 365-day calendar. They share zero dates, and there are zero dates between them.

For a delivery contract the distinction matters. A delay at the mainland collection point could affect the opening of June deliveries. To assess that risk, a buyer would need dispatch histories, fruit condition on arrival and transit times for both origins.

## Two harvests with the same closing date

Jordan’s Northern Highlands have a different pattern. Guava opens August 30, pomegranate September 15. Both finish October 30. The two remaining August dates and the first 14 in September give guava a 16-date lead. The final 46 dates belong to both windows.

The local fig entry covers January through December. Including it in the intersection leaves the answer at 46. That arithmetic provides no further evidence of a fig peak in September or October.

## When planting order reverses in Eritrea

| Moist zone | Hazelnut planting  | Hazelnut harvest           |
| ---------- | ------------------ | -------------------------- |
| Highland   | April 30 to May 30 | November 20 to December 15 |
| Lowland    | June 10 to July 1  | October 30 to November 30  |

The highland planting window opens 41 days earlier. Harvest opens first in the lowland, by 21 days. Both harvest windows include November 20 through 30. A planting-to-harvest subtraction would implicitly treat those operations as belonging to one cohort of trees in one year. The source does not establish that link.

These records have different vintages. Eritrea’s entries date to February 2021, Jordan’s to October 2021 and Equatorial Guinea’s to April 2022. Each comparison stays within one country and uses inclusive endpoints. Current availability still needs independent confirmation at the collection point.

## Further reading

- [Can a full-year harvest calendar reveal a supply peak?](/journal/data/full-year-harvest-windows-and-peak-supply)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
