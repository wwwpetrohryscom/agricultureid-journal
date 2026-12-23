---
slug: 'vegetable-harvest-dates-by-growing-zone'
title: 'How much can a change of growing zone shift a vegetable harvest?'
subtitle: 'Nepal and Jordan offer two answers to the same question about okra'
description: 'Compare Nepalese okra zones with the Jordan Valley, follow two bottle gourd seasons and see how a single date changes a vegetable buying calendar.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '19:28:19'
authors: ['agricultureid-data']
tags: ['Okra', 'Vegetables', 'Harvest dates', 'Growing zones']
geographies:
  [
    'Nepal',
    'Jordan',
    'Pakistan',
    'Bangladesh',
    'Egypt',
    'Mauritius',
    'North Korea',
  ]
summary: 'Changing just one Nepalese zone moves the overlap with Jordanian okra from zero to 31 days. A second example shows why choosing the right season within a single zone matters just as much.'
keyPoints:
  [
    'The Nepal hill record covers the entire Jordan Valley okra harvest.',
    'Two bottle gourd records from the same plain give different results.',
    'A common harvest date does not establish a common picking peak.',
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
    supports: 'Planting and harvest records for BGD001, EGY001, JOR001, MUS001, NPL001, NPL002, PAK014, PRK001. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'okra-peppers-nepal-jordan-pakistan',
      'bottle-gourd-bangladesh-egypt-mauritius',
      'spinach-jordan-nepal-korea',
      'okra-calendar',
      'sweet-pepper-calendar',
      'yardlong-bean-calendar',
      'bottle-gourd-calendar',
      'spinach-calendar',
      'chinese-cabbage-calendar',
      'kohlrabi-calendar',
    ]
---

An importer looking for a second supplier of okra for July might begin with a country list. A better first question for the grower is where the pods will come from. Hold the Jordanian reference fixed and change only the Nepalese growing zone. The answer changes from no common harvest dates to an entire month of overlap.

## Keep the reference window fixed

The Northern Jordan Valley entry runs from June 30 through July 30. The following FAO records use the same crop and include both endpoints. Each row answers the same question about those 31 dates.

| Okra record                | Harvest            | Days shared with the valley |
| -------------------------- | ------------------ | --------------------------: |
| Nepal, Terai               | May 1 to 30        |                           0 |
| Nepal, hills               | June 1 to August 1 |                          31 |
| Pakistan, irrigated plains | May 1 to August 31 |                          31 |

The last two rows return the same answer because the Jordanian period is the shorter one. For a buyer trying to extend the season into late August, the distinction between August 1 and August 31 matters. A count of shared dates answers the simultaneous supply question. The closing date answers the extension question.

## A second season can change the answer again

Consider bottle gourd in the Old Himalayan Piedmont Plain of Bangladesh. Both records have the same location code, BGD001. Egypt’s Delta lists June 1 through August 31. The Coastal Belt of Mauritius lists February 1 through August 31.

| Bangladesh harvest   | Shared with Egypt | Shared with Mauritius |
| -------------------- | ----------------: | --------------------: |
| January 5 to March 5 |                 0 |                    33 |
| July 15 to August 15 |                32 |                    32 |

Collapsing the Bangladesh entries to their earliest opening and latest closing would create a fictitious stretch from March 6 through July 14. It would also suggest that all of June coincides with the Egyptian window. Keeping the two rows separate removes that error.

## How much weight should one day carry?

In the western lowlands of North Korea, one spinach harvest closes May 25. A Chinese cabbage harvest opens that day. Both are recorded on May 25, but a whole week of simultaneous picking cannot be inferred. Even a match between two dates for the same crop says nothing about weekly tonnage.

For a real inquiry, write down the farm location, season identifier and required delivery week. Check the source dates first, then ask for the supplier’s intended picking dates and transit time. The calendar describes a recurring harvest period. Freshness on arrival depends on what happens after picking.

## Further reading

- [When a shared planting season leads to separate harvests](/journal/data/seed-crop-calendars-and-the-july-boundary)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
