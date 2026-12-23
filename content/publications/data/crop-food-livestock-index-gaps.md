---
slug: 'crop-food-livestock-index-gaps'
title: 'How crop, food and livestock indices move apart'
subtitle: 'Two benchmarks can give opposite answers about growth. Six country examples show how to read a production index.'
description: 'Compare crop, food and livestock indices in six countries. See how Spain’s crop index rose over a decade yet stayed below its 2014–2016 base.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
authors: ['agricultureid-data']
tags:
  [
    'crop production index',
    'livestock production index',
    'food production',
    'Spain',
    'Brazil',
    'Thailand',
    'Australia',
  ]
geographies: ['Brazil', 'India', 'Thailand', 'Australia', 'Spain', 'Argentina']
summary: 'Spain’s crop index increased from 81.38 to 87.04 between 2012 and 2022. It ended the period above its starting value and below the base of 100. Thailand’s crop and food measures moved in opposite directions over the same decade.'
keyPoints:
  [
    'The base is the 2014–2016 average for the country and product group.',
    'India added 35.52 food index points between 2012 and 2022, equivalent to about 38.5% growth from the 2012 level.',
    'Australia’s crop and livestock indices were on different sides of 100 in 2022.',
  ]
sources:
  - id: wdi-ag-prd-crop-xd
    title: 'World Development Indicators – Crop production index (2014-2016 = 100)'
    organization: 'World Bank'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/AG.PRD.CROP.XD
    supports: 'AG.PRD.CROP.XD definition, units and coverage.'
  - id: archive-ag-prd-crop-xd
    title: 'Crop production index – archived WDI observations (JSON)'
    organization: 'AgricultureID'
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://raw.githubusercontent.com/wwwpetrohryscom/agricultureid/2d2f48f68864bde2e324bdead3acb420a86f1486/data/snapshots/worldbank__AG.PRD.CROP.XD__2026-07-01.json
    supports: 'World Bank series AG.PRD.CROP.XD in version 2026-07-01. Numeric rows used for the country calculations.'
  - id: wdi-ag-prd-food-xd
    title: 'World Development Indicators – Food production index (2014-2016 = 100)'
    organization: 'World Bank'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/AG.PRD.FOOD.XD
    supports: 'AG.PRD.FOOD.XD definition, units and coverage.'
  - id: archive-ag-prd-food-xd
    title: 'Food production index – archived WDI observations (JSON)'
    organization: 'AgricultureID'
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://raw.githubusercontent.com/wwwpetrohryscom/agricultureid/2d2f48f68864bde2e324bdead3acb420a86f1486/data/snapshots/worldbank__AG.PRD.FOOD.XD__2026-07-01.json
    supports: 'World Bank series AG.PRD.FOOD.XD in version 2026-07-01. Numeric rows used for the country calculations.'
  - id: wdi-ag-prd-lvsk-xd
    title: 'World Development Indicators – Livestock production index (2014-2016 = 100)'
    organization: 'World Bank'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/AG.PRD.LVSK.XD
    supports: 'AG.PRD.LVSK.XD definition, units and coverage.'
  - id: archive-ag-prd-lvsk-xd
    title: 'Livestock production index – archived WDI observations (JSON)'
    organization: 'AgricultureID'
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://raw.githubusercontent.com/wwwpetrohryscom/agricultureid/2d2f48f68864bde2e324bdead3acb420a86f1486/data/snapshots/worldbank__AG.PRD.LVSK.XD__2026-07-01.json
    supports: 'World Bank series AG.PRD.LVSK.XD in version 2026-07-01. Numeric rows used for the country calculations.'
related:
  dataPages:
    [
      'crop-food-indices-brazil-india-thailand',
      'livestock-crops-australia-spain-argentina',
      'worldbank-ag-prd-crop-xd',
      'worldbank-ag-prd-food-xd',
      'worldbank-ag-prd-lvsk-xd',
    ]
  countries: ['brazil', 'india', 'thailand', 'australia', 'spain', 'argentina']
---

## What does a change of 35.52 points mean?

India’s food production index rose from 92.30 in 2012 to 127.82 in 2022. Subtract the earlier level to obtain a 35.52-point difference. Divide that difference by 92.30 to get growth of about 38.5%. A third number, 27.82%, measures how far the 2022 level stood above the 2014–2016 base.

All three calculations are valid. They answer different questions. A report that says only “up 35.52” leaves a reader guessing about the unit and the starting point.

| Country  | Crops 2012 | Crops 2022 | Food 2012 | Food 2022 |
| -------- | ---------: | ---------: | --------: | --------: |
| Brazil   |      90.56 |     115.91 |     91.55 |    113.77 |
| India    |      95.63 |     123.29 |     92.30 |    127.82 |
| Thailand |     106.02 |     106.60 |    106.29 |    104.20 |

Brazil recorded increases in both series. Thailand’s crop index rose by 0.58 points while its food index fell by 2.09. The series have different product coverage. For example, the food indicator excludes tea and coffee. Explaining Thailand’s actual divergence would require the component quantities and weights. The aggregate figures cannot assign the movement to any one crop.

## Which benchmark changes the answer for Spain?

| Country   | Livestock 2012 | Livestock 2022 | Crops 2012 | Crops 2022 |
| --------- | -------------: | -------------: | ---------: | ---------: |
| Australia |          88.46 |          87.48 |     111.34 |     146.08 |
| Spain     |          94.11 |         118.70 |      81.38 |      87.04 |
| Argentina |          95.99 |         113.91 |      82.09 |     107.33 |

Spain ended the decade 12.96% below the base for crops. Against 2012, however, crop production rose by about 7%. The livestock index rose by 24.59 points and ended above its own base. Reporting only whether each sector passed 100 would hide the direction of change from 2012.

Australia offers another check. Its livestock index ended just 0.98 points below its 2012 level, while the crop index rose by 34.74 points. Both of Argentina’s series ended above their respective base averages. Comparing the livestock levels across these countries cannot tell a processor which market produced the most meat.

## Reconstruct the comparison

Use the crop, livestock and food series in the World Development Indicators snapshot dated 1 July 2026. Select 2012 and 2022 for each country code. The underlying indices use a fixed base to combine different commodities. Report index points for subtraction, percentages for growth, and physical units only when the underlying commodity series supplies them. The endpoints alone do not describe the path during the intervening years.
