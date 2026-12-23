---
slug: egypt-potato-sugar-beet-seasons
title: Why Egypt’s two potato seasons change the sugar beet comparison
subtitle: The Delta calendar pairs autumn planting with one potato season and spring harvest with another
description: Compare two Egyptian potato seasons with sugar beet in the Delta. Trace the 15 shared planting dates and the 12 shared harvest dates across a year boundary.
section: data
publicationType: ANALYSIS
status: PUBLISHED
datePublished: '2026-12-23'
authors: [agricultureid-data]
tags: [Egypt, potatoes, sugar beet, Delta, harvest, planting]
geographies: [Egypt]
summary: In Egypt’s Delta, the FAO calendar places sugar beet and the second potato season together for 15 planting dates in October. Their spring harvest comparison involves the first potato season instead. Those harvest windows share 12 dates.
keyPoints:
  - The second potato harvest runs through New Year into January.
  - The two potato entries for each zone must stay separate to preserve the link between planting and harvest.
  - Twelve zones supply 24 potato records and 12 sugar beet records in this extract.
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/db3d154a19aae86b82d766c3834ac3058ceb6219/data/calendars/fao.ts
    supports: Egyptian zone records EGY001 through EGY012, both potato seasons and sugar beet, dated February 26, 2021.
related:
  dataPages: [potato-calendar, sugar-beet-calendar]
  countries: [egypt]
---

## Start with the three rows for the Delta

Suppose a buyer wants to know whether the potatoes planted alongside sugar beet might arrive at the same time as the beet. In the Egyptian Delta record, an October planting overlap and an April harvest overlap both appear. They involve two different potato seasons.

| Delta record     | Planting      | Harvest       |
| ---------------- | ------------- | ------------- |
| Potato, season 1 | Jan 1–Feb 1   | Apr 20–May 30 |
| Potato, season 2 | Sep 15–Oct 15 | Dec 15–Jan 20 |
| Sugar beet       | Oct 1–20      | Apr 10–May 1  |

The season numbers identify separate entries for the same crop in the same zone. The second potato harvest crosses December 31. Stopping the analysis at the end of the calendar year would omit its last 20 dates.

## Follow one autumn into the next spring

Begin with the potato planting that opens on September 15. Sugar beet planting begins on October 1. Both windows are open through October 15. Counting both endpoints gives 15 shared planting dates.

By January 20 the second potato harvest window closes. Meanwhile the first potato planting interval has already opened on January 1. Its crop appears in the spring comparison.

| Operation with sugar beet | Potato season | Shared dates | Calendar days |
| ------------------------- | ------------- | ------------ | ------------- |
| Planting                  | 2             | Oct 1–15     | 15            |
| Harvest                   | 1             | Apr 20–May 1 | 12            |

For the second calculation, April 20 through April 30 contributes eleven dates. May 1 adds one. The early end of beet harvest determines the limit even though potato harvesting continues through May 30.

## How much independent evidence do the other zones add?

The archived Egyptian records contain the same three sets of dates in each of twelve zones, EGY001 through EGY012. Counting the 24 potato entries as 24 different locations would double the actual geographic coverage. Treating every repeated window as independent evidence of farm behaviour would also give a false sense of precision.

For a seasonal purchasing plan, keep a separate line for each crop, zone and season. That preserves the December to January interval and avoids creating a fictitious potato crop planted in September and harvested in May.

The underlying FAO records carry a February 26, 2021 update date. They provide a historical reference for comparing seasonal patterns. Current district conditions, grown area and delivery contracts would all matter for a forecast.
