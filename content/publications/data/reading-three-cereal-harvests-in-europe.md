---
slug: 'reading-three-cereal-harvests-in-europe'
title: 'How one harvest changes the case for a grain supplier'
subtitle: 'What three seasons reveal in Poland, Italy and Spain'
description: 'Trace cereal output from 2022 to 2024 in six European regions and see how a low harvest, a boundary choice and a weighting rule alter the comparison.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '14:34:10'
authors: ['agricultureid-data']
tags: ['grain supply', 'crop area', 'regional boundaries']
geographies: ['Poland', 'Italy', 'Spain']
summary: 'A two-year change in Spanish grain supply looks different with a third observation. A Polish example shows how an incorrect regional boundary can shift the starting figure by hundreds of thousands of tonnes.'
keyPoints:
  [
    'Castilla-La Mancha gained over two million tonnes between 2023 and 2024.',
    'Veneto and Andalusia finished 2024 within 27,110 tonnes of each other.',
    'The full Mazovia total includes the Warsaw capital region.',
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
      'greater-poland-mazovia-cereals',
      'italy-spain-regional-cereals',
      'regional-greater-poland',
      'regional-mazovia',
      'regional-apulia',
      'regional-veneto',
      'regional-andalusia',
      'regional-castilla-la-mancha',
    ]
---

Suppose a buyer first examined Castilla-La Mancha in 2023. A year later its cereal harvest had grown by about 145%. Taking that change as the starting point for a growth projection misses a useful observation. In 2022 the region had already produced almost as much grain as it did in 2024.

## How much weight should one low harvest carry?

These are Eurostat cereal harvests at EU standard humidity, in thousand tonnes. The category includes cereals grown for grain and seed. Each row covers the same regional boundary throughout.

| Region             |     2022 |     2023 |     2024 |
| ------------------ | -------: | -------: | -------: |
| Castilla-La Mancha | 3,568.91 | 1,501.83 | 3,673.53 |
| Andalusia          | 1,415.71 |   789.52 | 1,910.16 |
| Apulia             |   928.50 |   953.47 |   904.64 |
| Veneto             | 1,990.20 | 2,471.11 | 1,937.27 |

Castilla-La Mancha added 2.172 million tonnes in the last step. Its reported area actually declined by about 1,300 hectares. That directs attention toward crop mix and production per hectare. The table alone cannot establish what caused the rebound.

The same three seasons tell a different story in Veneto. Its highest harvest came in the year both Spanish regions recorded their lowest. By 2024 Veneto and Andalusia were only 27,110 tonnes apart. A buyer testing alternative supply areas should check whether this timing difference persists in a longer series before treating it as protection against a poor season.

## A boundary can change the Polish comparison

For Mazovia, a search by name can lead to PL92 alone. The broader PL9 macroregion also contains PL91, the capital region. The figures below show how to rebuild the 2024 total, alongside Greater Poland for comparison.

| Territory                   | Thousand ha | Thousand tonnes |
| --------------------------- | ----------: | --------------: |
| Warsaw capital region, PL91 |      107.47 |          470.53 |
| Mazowiecki regionalny, PL92 |      738.18 |        2,957.11 |
| Full Mazovia, PL9           |      845.64 |        3,427.64 |
| Greater Poland, PL41        |      954.64 |        5,188.25 |

Adding the component areas gives 845.65 thousand hectares. The published total is 845.64, a difference of ten hectares at the displayed precision. Use the published aggregate when available. Divide total tonnes by total hectares to obtain about 4.05 tonnes per hectare for Mazovia. Giving the two component rates equal weight would give the smaller capital region too much influence.

For a reproducible supplier review, save the regional code, crop code and extraction year with the figures. Revisit the weakest season as well as the latest one. Three observations can identify questions for a supplier, but they cannot establish a dependable minimum harvest.

## Further reading

- [When more cereal hectares deliver less grain](/journal/data/regional-cereal-area-and-output-in-france-and-germany)
- [How AgricultureID handles conflicting official sources](/journal/agricultureid/how-agricultureid-handles-conflicting-official-sources)
