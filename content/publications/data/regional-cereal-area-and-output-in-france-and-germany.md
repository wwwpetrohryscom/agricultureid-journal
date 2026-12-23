---
slug: 'regional-cereal-area-and-output-in-france-and-germany'
title: 'When more cereal hectares deliver less grain'
subtitle: 'Reading France and Germany through regional grain balances'
description: 'Compare cereal hectares and production in Bretagne, Occitanie and two German states using the 2024 Eurostat observations and their definition flags.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '14:34:10'
authors: ['agricultureid-data']
tags: ['cereals', 'regional statistics', 'Eurostat']
geographies: ['France', 'Germany']
summary: 'More land and more output went together in the German comparison. The French regions reversed that relationship. A short calculation shows how the difference arose.'
keyPoints:
  [
    'Bretagne produced 425,400 more tonnes on 78,350 fewer hectares.',
    'Schleswig-Holstein had the higher output per hectare in the German pair.',
    'Keep the German definition flags with the numbers.',
  ]
sources:
  - id: regional-estat
    title: 'Regional crop production, apro_cpshr, cereals for grain including seed (C0000)'
    organization: 'Eurostat'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://ec.europa.eu/eurostat/databrowser/view/apro_cpshr/default/table
    supports: 'Regional cereal area and harvested production at EU standard humidity, 2022–24. The German output series carry the definition flag d.'
  - id: regional-eu2022
    title: 'C0000 regional observations for 2022'
    organization: 'Eurostat'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/apro_cpshr?lang=en&crops=C0000&time=2022
    supports: 'Area, production and observation flags in 2022.'
  - id: regional-eu2023
    title: 'C0000 regional observations for 2023'
    organization: 'Eurostat'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/apro_cpshr?lang=en&crops=C0000&time=2023
    supports: 'Area, production and observation flags in 2023.'
  - id: regional-eu2024
    title: 'C0000 regional observations for 2024'
    organization: 'Eurostat'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/apro_cpshr?lang=en&crops=C0000&time=2024
    supports: 'Area, production and observation flags in 2024.'
related:
  dataPages:
    [
      'bretagne-occitanie-cereals',
      'baden-wurttemberg-schleswig-holstein-cereals',
      'regional-bretagne',
      'regional-occitanie',
      'regional-baden-wurttemberg',
      'regional-schleswig-holstein',
    ]
---

A grain merchant choosing where to open a collection point has two distinct questions. How much grain did farmers harvest across a region? How concentrated was that production on the land devoted to cereals? Two European comparisons show why the answers can point in different directions.

## A smaller area and a larger French harvest

Eurostat’s C0000 category covers cereals grown for grain, including seed. The table uses harvested production at EU standard humidity and the corresponding crop area. The last column divides production by area. The thousands cancel.

| Region, 2024 | Thousand ha | Thousand tonnes | Calculated t/ha |
| ------------ | ----------: | --------------: | --------------: |
| Bretagne     |      576.57 |        4,019.59 |            6.97 |
| Occitanie    |      654.92 |        3,594.19 |            5.49 |

Occitanie had almost 14% more cereal area. Bretagne nevertheless delivered about 12% more harvested grain. Its higher aggregate tonnes per hectare more than covered the difference in area.

This relationship held in the two earlier observations too. In 2022 the gap exceeded a million tonnes. In 2023 it narrowed to just over 404,000 tonnes. A planner who used the first harvest to size a permanent facility would have seen a very different advantage.

## The German states reverse the result

| State, 2024        | Thousand ha | Thousand tonnes | Calculated t/ha |
| ------------------ | ----------: | --------------: | --------------: |
| Baden-Württemberg  |       449.0 |         2,964.6 |            6.60 |
| Schleswig-Holstein |       273.3 |         2,042.6 |            7.47 |

Here the smaller area again had more grain per hectare. This time the difference was too small to offset a gap of 175,700 hectares. Baden-Württemberg harvested 922,000 tonnes more.

Eurostat attaches a lower-case “d” to both German production observations, indicating a difference in definition. Keep the two domestic comparisons separate. A single ranking across borders would require checking the underlying national definitions and crop composition first.

## From a regional total to a collection point

Start with the individual grains a facility can accept. For each one, estimate the tonnes retained for farm use and the share already under contract. Then repeat the calculation inside the proposed haul radius. Even a high volume per cereal hectare can leave collection points far apart when cereal fields occupy a small share of the surrounding landscape.

## Further reading

- [How one harvest changes the case for a grain supplier](/journal/data/reading-three-cereal-harvests-in-europe)
- [How AgricultureID handles conflicting official sources](/journal/agricultureid/how-agricultureid-handles-conflicting-official-sources)
