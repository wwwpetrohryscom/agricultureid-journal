---
slug: 'plains-wheat-and-sorghum-yield-gaps'
title: 'How much of the Plains grain recovery came from yield?'
subtitle: 'An acreage and yield calculation for winter wheat, grain sorghum and spring wheat'
description: 'Use USDA state harvests to separate changes in acres and yield for Kansas sorghum, Texas winter wheat and spring wheat in the northern Plains.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '15:40:20'
authors: ['agricultureid-data']
tags: ['winter wheat', 'grain sorghum', 'spring wheat', 'Great Plains']
geographies: ['United States']
summary: 'Kansas harvested the same sorghum acreage twice and gained 70 million bushels. Texas gained sorghum through an expansion of area despite a lower yield.'
keyPoints:
  [
    'Kansas gained 25 bushels per acre of grain sorghum in one year.',
    'More Texas sorghum acres offset a lower yield.',
    'Minnesota spring wheat yield rose while volume fell.',
  ]
sources:
  - id: regional-nass25
    title: 'Crop Production 2025 Summary, winter wheat, p. 25–26 (PDF)'
    organization: 'USDA National Agricultural Statistics Service'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=25
    supports: 'Winter wheat harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.'
  - id: regional-nass17
    title: 'Crop Production 2025 Summary, grain sorghum, p. 17 (PDF)'
    organization: 'USDA National Agricultural Statistics Service'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=17
    supports: 'Grain sorghum harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.'
  - id: regional-nass27
    title: 'Crop Production 2025 Summary, other spring wheat, p. 27 (PDF)'
    organization: 'USDA National Agricultural Statistics Service'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=27
    supports: 'Other spring wheat harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.'
related:
  dataPages:
    [
      'winter-wheat-kansas-texas-nebraska',
      'sorghum-kansas-texas-nebraska',
      'spring-wheat-dakotas-minnesota',
      'regional-kansas',
      'regional-texas',
      'regional-nebraska',
      'regional-north-dakota',
      'regional-south-dakota',
      'regional-minnesota',
    ]
---

Kansas and Texas both harvested more grain sorghum in 2025 than in 2024. The similarity ends at the production column. Kansas held harvested acreage steady, while Texas expanded it enough to overcome a nine-bushel decline per acre.

USDA’s January 2026 annual summary provides a useful check on a common shortcut in grain analysis. Using a change in production as a measure of a change in field performance can give the wrong direction.

## A case with no acreage change

| Grain sorghum | Acres in 2024, millions | Acres in 2025, millions | Yield change, bu/acre | Output change, million bu |
| ------------- | ----------------------: | ----------------------: | --------------------: | ------------------------: |
| Kansas        |                    2.80 |                    2.80 |                   +25 |                     +70.0 |
| Texas         |                    1.45 |                    1.90 |                    −9 |                     +10.8 |
| Nebraska      |                    0.26 |                   0.205 |                    +2 |                    −4.265 |

The Kansas change follows directly from 2.8 million acres multiplied by 25 bushels. In Texas, holding the earlier yield of 62 bushels constant on the additional 450,000 acres would add 27.9 million bushels. Applying the actual decline to all 1.9 million acres removes 17.1 million.

Nebraska shows the other side of the calculation. An improvement from 85 to 87 bushels was too small to overcome a decline of 55,000 acres. These calculations allocate the change arithmetically. They cannot establish why growers harvested different areas.

## Winter wheat moved differently

| Winter wheat | 2024 bu/acre | 2025 bu/acre | 2024 million bu | 2025 million bu |
| ------------ | -----------: | -----------: | --------------: | --------------: |
| Kansas       |           43 |           51 |          307.45 |           346.8 |
| Texas        |           31 |           37 |            80.6 |            85.1 |
| Nebraska     |           52 |           47 |           47.84 |          37.835 |

Kansas and Texas both cut fewer winter wheat acres. In Kansas an additional eight bushels per acre on 6.8 million acres contributed 54.4 million bushels, more than the 15.05 million lost to acreage at the old yield. In Nebraska both acreage and yield declined.

## Keep the wheat class visible

Farther north, Minnesota’s other spring wheat yield increased from 68.5 to 69 bushels per acre. The state harvested 80,000 fewer acres and lost 4.93 million bushels. North Dakota lost 33.69 million bushels as both area and yield fell.

A mill assessing supplies should keep the class in its request for quotes. The spring series here excludes durum and winter wheat. Protein, grade and distance to the mill still need to be established for the grain on offer.

## Further reading

- [Why Iowa gained corn but lost soybeans in 2025](/journal/data/corn-soybeans-and-silage-across-the-midwest)
- [Read the evidence and coverage labels](/journal/guides/verified-partial-and-not-yet-indexed)
