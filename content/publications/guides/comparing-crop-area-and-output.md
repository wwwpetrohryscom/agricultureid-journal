---
slug: 'comparing-crop-area-and-output'
title: 'Why wheat yield changes when the area measure changes'
subtitle: 'A worked comparison of area definitions in Eurostat, FAOSTAT and USDA Quick Stats'
description: 'See how 450 tonnes can imply either 4.5 or 5 tonnes per hectare, then check the area basis and scale of international crop statistics.'
section: 'guides'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
authors: ['agricultureid-editorial']
tags: ['crop statistics', 'harvested area', 'yield', 'wheat']
summary: 'Differences in the area denominator can move a calculated yield even when every source agrees about production. A small reconciliation table can isolate the effect before a cross-country comparison.'
keyPoints:
  [
    'Keep sown and harvested hectares in separate columns.',
    'Read the unit scale before calculating ratios.',
    'Check crop coverage and geography before combining national and regional figures.',
  ]
sources:
  - id: registry-estat
    title: 'Crop production metadata and definitions'
    organization: 'Eurostat'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://ec.europa.eu/eurostat/cache/metadata/en/apro_cp_esms.htm
    supports: 'European crop statistics by product and measure.'
  - id: registry-fao
    title: 'Crop production, yield and harvested area'
    organization: 'Food and Agriculture Organization of the United Nations'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://data.fao.org/catalog/iso/d24a448b-3b62-4c09-8c1d-4a39bb599876
    supports: 'International production, yield and area harvested series.'
  - id: registry-nass
    title: 'Selecting Quick Stats data'
    organization: 'USDA National Agricultural Statistics Service'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://www.nass.usda.gov/Quick_Stats/
    supports: 'US agricultural observations at the selected geographic level.'
related:
  dataPages:
    [
      'eurostat-faostat-crop-area',
      'nass-eurostat-crop-production',
      'koppen-dsb',
    ]
  registries: ['eurostat-agriculture', 'faostat', 'usda-nass-quickstats']
  tools: [production-area-yield-calculator, packaging-quantity-estimator]
---

Imagine a wheat farm that sows 100 hectares and harvests 90. Its grain output is 450 tonnes. One reader calculates 4.5 tonnes per hectare. Another calculates 5. Both can reproduce their figures from the same farm record.

## What changed in the calculation?

The first reader spreads production across every hectare sown. The second uses only the area brought to harvest. The difference is half a tonne per hectare, or about 11.1% of the first figure. The farm harvested exactly the same quantity in both calculations.

| Area basis | Hectares | Output per hectare |
| ---------- | -------: | -----------------: |
| Sown       |      100 |              4.5 t |
| Harvested  |       90 |              5.0 t |

These numbers are hypothetical. They show why the area field deserves its own column in a comparison of public records.

## The same source can use several area concepts

Eurostat’s crop production metadata distinguishes sown area for cereals grown for grain from harvested area for fresh vegetables. Even within one statistical system, the meaning of an area observation can change with the crop category.

FAOSTAT publishes harvested area, production and yield series. In a wheat comparison, retain the element name and the exact crop item from the export. Check the metadata for the published yield before substituting a ratio built from two other rows.

| Source           | Detail worth retaining                   |
| ---------------- | ---------------------------------------- |
| Eurostat         | Crop category, area definition and scale |
| FAOSTAT          | Item, element, unit and observation flag |
| USDA Quick Stats | Data item, geographic level and period   |

## How to check a discrepancy before publication

USDA Quick Stats lets a reader narrow a search by commodity, location and time. A national row and several state rows can describe overlapping production. Choose one geographic level first.

Next, check the scale. A table reporting 0.45 thousand tonnes and a file reporting 450 tonnes agree after conversion. For a quantity reported by volume, keep the original measure until the appropriate conversion is documented.

Finally, reproduce the arithmetic using the displayed inputs and label the result as calculated. A discrepancy that survives these checks may warrant comparing release dates, revisions or product definitions. Preserve both source values until the reason is clear.

## Further reading

- [Reading a drought map](/journal/climate/how-to-read-the-drought-monitor)
- [Wheat in official records](/journal/crops/wheat-in-the-official-record)
- [US cost forecasts](/journal/markets/us-cost-of-production-forecasts-2026-2027)
- [The August 2026 drought map](/journal/news/drought-monitor-week-of-25-august-2026)
