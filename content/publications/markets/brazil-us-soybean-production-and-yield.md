---
slug: brazil-us-soybean-production-and-yield
title: Why Brazil produced more soybeans than the US in 2024
subtitle: The difference between yield per hectare and the size of the harvest
description: Brazil harvested 25.64 million tonnes more soybeans than the United States in 2024 despite a lower yield. Compare output, hectares and changes since 2023.
section: markets
publicationType: ANALYSIS
dataNature: OBSERVED
status: PUBLISHED
datePublished: '2026-12-23'
authors: [agricultureid-data]
tags: [soybeans, oilseeds, production, Brazil, United States, FAOSTAT]
geographies: [Brazil, United States]
summary: Brazil harvested 144.47 million tonnes of soybeans in 2024 and the United States harvested 118.84 million. Brazil had 11.08 million more harvested hectares. That area advantage outweighed a US yield advantage of 265.4 kg per hectare.
keyPoints:
  - The production gap narrowed from 38.87 million tonnes in 2023 to 25.64 million in 2024.
  - Brazil’s harvested area increased by 3.4% while its yield fell by 8.1%.
  - The figures cover soybean harvests. Oil output, exports and revenue each require additional data.
sources:
  - id: faostat-qcl
    title: Crops and livestock products (QCL)
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://www.fao.org/faostat/en/#data/QCL
    supports: National soybean harvests, harvested area and yield for Brazil and the United States.
  - id: faostat-release
    title: Agricultural production statistics 2010–2024
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://www.fao.org/statistics/highlights-archive/highlights-detail/agricultural-production-statistics-2010-2024/en
    supports: Scope and period of the production release.
  - id: qcl-records
    title: Archived FAOSTAT production series (JSON)
    organization: AgricultureID
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/529788f1a6dee2fef7810a9fda8825ba4e3f8dea/data/snapshots/faostat__production__2025-12-31.json
    supports: Stored rows for BRA and USA. FAO, FAOSTAT Production, CC BY 4.0. AgricultureID calculated differences and percentage changes.
related:
  dataPages: [major-oilseeds, soybeans]
  countries: [brazil, united-states]
  crops: [soybean]
  tools: [production-area-yield-calculator]
---

## Which country grew more soybeans per hectare?

The United States harvested **3,412.5 kg/ha** in 2024. Brazil harvested **3,147.1 kg/ha**. For every hectare in the national averages, the US figure was 265.4 kg higher. Across the whole crop, Brazil produced 21.6% more tonnes.

The difference becomes clear when the area column sits beside the yield column.

| Country and year   | Harvested ha | Yield (kg/ha) | Soybeans (t) |
| ------------------ | -----------: | ------------: | -----------: |
| Brazil 2023        |   44,417,552 |       3,425.3 |  152,144,238 |
| United States 2023 |   33,294,250 |       3,402.2 |  113,272,630 |
| Brazil 2024        |   45,906,902 |       3,147.1 |  144,473,768 |
| United States 2024 |   34,823,570 |       3,412.5 |  118,836,440 |

## How did the gap narrow?

Subtracting US production from Brazil’s gives **25,637,328 tonnes** in 2024. The year before, the difference was 38,871,608 tonnes.

Two movements closed the gap by 13,234,280 tonnes. Brazil’s harvest fell by 7,670,470 tonnes and the US harvest grew by 5,563,810 tonnes. Looking only at the Brazilian crop would miss over two fifths of the change.

The two countries also switched places on yield. Brazil’s average exceeded the US figure by 23.1 kg/ha in 2023. A year later Brazil’s yield had fallen by 278.2 kg/ha while the US figure had risen by 10.3 kg/ha.

## Why did Brazil harvest less on more land?

Brazil added 1,489,350 harvested hectares between the two years, an increase of about 3.4%. Its yield fell about 8.1%. Multiplying the area and yield ratios gives approximately 0.95, consistent with the 5.0% decline in the published harvest.

For a quick check, multiply harvested hectares by kg/ha and divide by 1,000 to convert kilograms into tonnes. The published yields are rounded, so use the source totals for an exact comparison. Neither series identifies the cause of the yield change.

## What can a buyer infer from this table?

A larger crop can be consumed domestically, exported as beans, crushed or carried into stocks. To compare soybean shipments, match the trade product, flow and reporting period. To compare oil output, check the volume processed and the oil recovery rate. A tonne of harvested soybeans cannot stand in for a tonne of oil.

## How to reproduce the figures

The figures come from FAOSTAT Crops and livestock products, version 31 December 2025, retrieved 27 August 2026. In the archived extract select **soybeans**, country codes **BRA** and **USA**, and the calendar years 2023 and 2024. Read production, harvested area and yield separately. All twelve records fall in the extract’s observed category, which includes official and externally supplied values.

The comparison uses harvest years. Marketing years can span two calendar years and would answer a different question. FAO provides the data under CC BY 4.0. AgricultureID calculated the changes using unrounded quantities.
