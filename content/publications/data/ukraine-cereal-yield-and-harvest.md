---
slug: ukraine-cereal-yield-and-harvest
title: Why Ukraine harvested less grain despite higher cereal yields
subtitle: Comparing the 2021 and 2023 harvests, with a separate look at 2024
description: Ukraine’s cereal yield rose 2.3% between 2021 and 2023 while output fell 30.5%. Reconstruct the harvested area and compare five European countries.
section: data
publicationType: ANALYSIS
status: PUBLISHED
datePublished: '2026-12-23'
authors: [agricultureid-data]
tags: [Ukraine, cereal yield, harvested area, World Bank, production]
geographies: [Ukraine, Poland, Romania, Hungary, Czechia]
summary: Ukraine produced 59.32 million tonnes of cereals in 2023, down from 85.37 million in 2021. Yield per harvested hectare rose from 5,454.6 to 5,578.1 kg. A smaller harvested area more than offset that gain.
keyPoints:
  - The two published indicators imply about 15.65 million hectares harvested in 2021 and 10.63 million in 2023.
  - Comparing 2023 with 2022 gives a different result. Both output and yield rose over that shorter interval.
  - The 2024 Ukraine record stands on its own. The latest year shared by all five countries in this extract is 2023.
sources:
  - id: wdi-yield
    title: World Development Indicators – Cereal yield (kg per hectare)
    organization: World Bank
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/AG.YLD.CREL.KG
    supports: Harvested area denominator, crops included and dry grain definition.
  - id: wdi-production
    title: World Development Indicators – Cereal production (metric tons)
    organization: World Bank
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/AG.PRD.CREL.MT
    supports: Aggregate production and exclusions for forage.
  - id: held-yields
    title: Archived yield observations (JSON)
    organization: AgricultureID
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/529788f1a6dee2fef7810a9fda8825ba4e3f8dea/data/snapshots/worldbank__AG.YLD.CREL.KG__2026-07-01.json
    supports: World Bank yield series used in both tables.
  - id: held-harvests
    title: Archived production observations (JSON)
    organization: AgricultureID
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/529788f1a6dee2fef7810a9fda8825ba4e3f8dea/data/snapshots/worldbank__AG.PRD.CREL.MT__2026-07-01.json
    supports: World Bank production series used to infer harvested area.
related:
  dataPages: [eastern-europe-producers, cereal-yield, cereal-production]
  countries: [ukraine, poland, romania, hungary, czechia]
  tools: [production-area-yield-calculator]
---

## How can a smaller harvest give a higher yield?

A harvest counts all the tonnes a country produces. Yield divides them by the hectares that reached harvest. That distinction matters when the area changes sharply. In Ukraine, the 2023 crop delivered an additional 123.5 kilograms per harvested hectare compared with 2021, yet the country harvested 26.05 million fewer tonnes.

| Year | Output (million t) | Yield (kg/ha) | Implied area (million ha) |
| ---- | -----------------: | ------------: | ------------------------: |
| 2021 |              85.37 |       5,454.6 |                     15.65 |
| 2022 |              53.54 |       4,614.2 |                     11.60 |
| 2023 |              59.32 |       5,578.1 |                     10.63 |
| 2024 |              55.65 |       5,147.7 |                     10.81 |

The choice of starting year changes the story. Measured from the lower 2022 base, production increased by 5.78 million tonnes in 2023. Measured from 2021, it was still 30.5% lower. A claim about “recovery” needs both dates.

## Reconstruct the hectares

Use production in tonnes and yield in kilograms per hectare. Convert tonnes to kilograms before dividing.

**Harvested hectares ≈ tonnes × 1,000 ÷ kg per hectare.**

For 2023, the calculation is 59,318,005.32 × 1,000 ÷ 5,578.1, or approximately 10,634,088 hectares. Using the full production figure avoids rounding the first table twice. The yield itself has one decimal place, so the implied area remains approximate.

Between 2021 and 2023 the implied area fell by about 32.1% while yield rose by 2.3%. Multiply the changes as factors. Roughly 0.679 times 1.023 gives 0.695, leaving about 69.5% of the earlier harvest.

These national totals cannot identify which fields left production, the effect of changes in statistical coverage or how much the mix of crops changed. Establishing those causes would require separate evidence. The calculation also says nothing about sown land that never reached harvest.

## Comparing Ukraine with four other countries

The 2023 figures illustrate why the largest harvest and the highest yield can belong to different countries.

| Country | Cereal yield (kg/ha) | Output (million t) |
| ------- | -------------------: | -----------------: |
| Ukraine |              5,578.1 |              59.32 |
| Poland  |              4,894.7 |              35.18 |
| Romania |              4,020.8 |              20.78 |
| Hungary |              6,252.0 |              15.04 |
| Czechia |              6,070.1 |               8.00 |

Hungary had the highest yield of the five, yet Ukraine harvested almost four times as much grain. Regional differences in crop mix make this an unsuitable test of how two farms would perform with the same crop.

## Where does 2024 fit?

Ukraine’s 2024 yield was 5,147.7 kg/ha, down 7.7% from 2023. The extract also has a 2024 value for Hungary. Poland, Romania and Czechia lack that year in the stored series. Using their 2023 records alongside Ukraine’s 2024 result would change the comparison.

The tables use World Development Indicators version 1 July 2026, retrieved 12 July 2026. They cover cereals harvested for dry grain, excluding crops harvested green or used for grazing. Country coverage can change in later releases. To repeat the calculation, select the same country code and year in both archived series below.
