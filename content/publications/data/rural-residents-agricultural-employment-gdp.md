---
slug: 'rural-residents-agricultural-employment-gdp'
title: 'Rural residents, agricultural jobs and value added'
subtitle: 'National statistics about where people live, where they work and where value is created need three separate denominators.'
description: 'Compare 2014 and 2024 rural population, employment and agricultural GDP shares in India, Vietnam, Thailand, Ethiopia, Kenya and Nigeria.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
authors: ['agricultureid-data']
tags:
  [
    'rural population',
    'employment in agriculture',
    'agricultural GDP',
    'Vietnam',
    'India',
    'Kenya',
    'Nigeria',
  ]
geographies: ['India', 'Vietnam', 'Thailand', 'Ethiopia', 'Kenya', 'Nigeria']
summary: 'Vietnam’s agricultural employment share declined 20.46 percentage points over a decade, more than three times the decline in its rural population share. In Kenya and Nigeria, agriculture gained GDP share as its employment share fell.'
keyPoints:
  [
    'Rural population covers all residents, including people outside employment.',
    'In Thailand, the rural population share fell by 15.56 points and agricultural employment share by 4.51 points.',
    'Kenya’s sector share of GDP increased by 4.09 points between 2014 and 2024. The employment share declined by 6.64 points.',
  ]
sources:
  - id: wdi-sp-rur-totl-zs
    title: 'World Development Indicators – Rural population (% of total population)'
    organization: 'World Bank'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SP.RUR.TOTL.ZS
    supports: 'SP.RUR.TOTL.ZS definition, units and coverage.'
  - id: archive-sp-rur-totl-zs
    title: 'Rural population – archived WDI observations (JSON)'
    organization: 'AgricultureID'
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://raw.githubusercontent.com/wwwpetrohryscom/agricultureid/2d2f48f68864bde2e324bdead3acb420a86f1486/data/snapshots/worldbank__SP.RUR.TOTL.ZS__2026-07-01.json
    supports: 'World Bank series SP.RUR.TOTL.ZS in version 2026-07-01. Numeric rows used for the country calculations.'
  - id: wdi-sl-agr-empl-zs
    title: 'World Development Indicators – Employment in agriculture (% of total employment)'
    organization: 'World Bank'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SL.AGR.EMPL.ZS
    supports: 'SL.AGR.EMPL.ZS definition, units and coverage.'
  - id: archive-sl-agr-empl-zs
    title: 'Agricultural employment – archived WDI observations (JSON)'
    organization: 'AgricultureID'
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://raw.githubusercontent.com/wwwpetrohryscom/agricultureid/2d2f48f68864bde2e324bdead3acb420a86f1486/data/snapshots/worldbank__SL.AGR.EMPL.ZS__2026-07-01.json
    supports: 'World Bank series SL.AGR.EMPL.ZS in version 2026-07-01. Numeric rows used for the country calculations.'
  - id: wdi-nv-agr-totl-zs
    title: 'World Development Indicators – Agriculture, forestry, and fishing, value added (% of GDP)'
    organization: 'World Bank'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/NV.AGR.TOTL.ZS
    supports: 'NV.AGR.TOTL.ZS definition, units and coverage.'
  - id: archive-nv-agr-totl-zs
    title: 'Agriculture in GDP – archived WDI observations (JSON)'
    organization: 'AgricultureID'
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://raw.githubusercontent.com/wwwpetrohryscom/agricultureid/2d2f48f68864bde2e324bdead3acb420a86f1486/data/snapshots/worldbank__NV.AGR.TOTL.ZS__2026-07-01.json
    supports: 'World Bank series NV.AGR.TOTL.ZS in version 2026-07-01. Numeric rows used for the country calculations.'
related:
  dataPages:
    [
      'rural-employment-india-vietnam-thailand',
      'agriculture-gdp-jobs-ethiopia-kenya-nigeria',
      'worldbank-sp-rur-totl-zs',
      'worldbank-sl-agr-empl-zs',
      'worldbank-nv-agr-totl-zs',
    ]
  countries: ['india', 'vietnam', 'thailand', 'ethiopia', 'kenya', 'nigeria']
---

## Who lives in rural areas, and who works in agriculture?

In 2024, 61.51% of Vietnam’s residents lived in areas classified as rural. Agriculture accounted for an estimated 25.87% of employment. Subtracting these shares would combine two populations. Children and people outside employment count in the first measure. A worker who lives in a town and works on a farm can count in the second.

| Country  | Rural % 2014 | Rural % 2024 | Jobs % 2014 | Jobs % 2024 |
| -------- | -----------: | -----------: | ----------: | ----------: |
| India    |        67.77 |        64.62 |       45.25 |       42.35 |
| Vietnam  |        68.05 |        61.51 |       46.34 |       25.87 |
| Thailand |        53.69 |        38.13 |       33.49 |       28.99 |

India’s two shares fell at similar rates in percentage points. Vietnam recorded a much larger employment shift. Thailand had a larger change in its rural population share. That third pattern deserves a check on settlement classifications before anyone draws a conclusion about migration.

To find out what fraction of rural residents work in agriculture, start with a household or labour survey that identifies both residence and industry for the same people. Decide whether the question covers all residents, people of working age or only employed residents. The answer changes with the choice.

## Can the sector gain GDP share while its employment share falls?

| Country  | GDP % 2014 | GDP % 2024 | Jobs % 2014 | Jobs % 2024 |
| -------- | ---------: | ---------: | ----------: | ----------: |
| Ethiopia |      38.52 |      34.77 |       69.56 |       61.01 |
| Kenya    |      18.35 |      22.44 |       53.14 |       46.50 |
| Nigeria  |      19.99 |      25.87 |       40.60 |       34.10 |

In Ethiopia, the sector’s share of GDP and its share of employment both fell. In Kenya and Nigeria, the employment shares also fell, but the GDP shares increased. Kenya moved from 18.35% of GDP to 22.44%. Nigeria moved from 19.99% to 25.87%.

For an agricultural processor, an increase in GDP share alone says little about the available volume of raw material. Value added excludes intermediate inputs, and relative prices and changes elsewhere in the economy affect the ratio. To examine productivity, look for real sector value added, hours worked and consistent coverage of forestry and fishing.

## What to keep with a quotation

These figures come from the World Development Indicators snapshot dated 1 July 2026. Agricultural employment uses modeled ILO estimates. Rural classifications depend on national definitions. The GDP measure includes agriculture, forestry and fishing. Both tables show percentages of the respective totals, and differences are calculated in percentage points on the stored values before rounding.
