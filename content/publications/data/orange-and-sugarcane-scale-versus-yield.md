---
slug: 'orange-and-sugarcane-scale-versus-yield'
title: 'Why a larger harvest can mean two different things'
subtitle: 'Separating harvested area from output per hectare in Brazilian oranges and Indian sugarcane'
description: 'Use official orange and sugarcane tables to separate scale from yield, avoid rounding errors and identify which local data a processor still needs.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '14:34:10'
authors: ['agricultureid-data']
tags: ['oranges', 'sugarcane', 'crop yield']
geographies: ['Brazil', 'India']
summary: 'Two pairs of states show output differences of roughly seventeen to one. The underlying contributions from area and yield differ sharply, with consequences for how a processor should assess supply.'
keyPoints:
  [
    'São Paulo had about 6.61 times Bahia’s harvested orange area.',
    'Uttar Pradesh’s reported cane yield exceeded Gujarat’s by about 7.9%.',
    'Rounded area can distort a yield reconstructed from totals.',
  ]
sources:
  - id: regional-ibge
    title: 'Produção Agrícola Municipal, table 1613, oranges in Bahia and São Paulo'
    organization: 'IBGE'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://apisidra.ibge.gov.br/values/t/1613/n3/29,35/v/216,214,112/p/2025/c82/2733
    supports: 'Area harvested, production and mean yield of oranges in 2025, state codes 29 and 35.'
  - id: regional-des
    title: 'Agricultural Statistics at a Glance 2023, table 2.21(b)'
    organization: 'Directorate of Economics and Statistics, Government of India'
    sourceType: GOVERNMENT
    accessedAt: '2026-12-23'
    url: https://nccd.gov.in/uploads/Agricultural_Statistics_at_a_Glance_2023_64c3ac54bf.pdf#page=147
    supports: 'Sugarcane area, production and reported yield by state for 2022–23.'
related:
  dataPages:
    [
      'bahia-sao-paulo-oranges',
      'gujarat-uttar-pradesh-sugarcane',
      'regional-bahia',
      'regional-sao-paulo',
      'regional-gujarat',
      'regional-uttar-pradesh',
    ]
---

A processing company comparing two candidate supply areas might begin with annual tonnes. In Brazil, São Paulo produced roughly 17.6 times as many oranges as Bahia in 2025. In India, the ratio of sugarcane output in Uttar Pradesh to Gujarat was about 16.7 in 2022–23. Those similar ratios conceal different combinations of land and production per hectare.

## Oranges combine two large differences

The Brazilian statistical agency IBGE publishes harvested area, fruit output and average yield together in its municipal agricultural production survey. Selecting the state level in table 1613 keeps the geographic units consistent.

| State, 2025 | Harvested ha |     Tonnes |  kg/ha |
| ----------- | -----------: | ---------: | -----: |
| Bahia       |       52,675 |    698,116 | 13,253 |
| São Paulo   |      347,958 | 12,269,593 | 35,262 |

The ratio of harvested areas is about 6.61. The ratio of yields is about 2.66. Multiply the two and the result is close to the observed production ratio. Small differences come from rounding. A study of orchard expansion that assumed identical yields in both states would miss a large part of the observed gap.

Before applying that average to a proposed orchard, ask how many hectares were already bearing fruit in the comparison district and which share met the intended processing specification.

## Sugarcane exposes a rounding problem

India’s agricultural statistics give area in millions of hectares to two decimal places. Table 2.21(b) also supplies the yield directly.

| State, 2022–23 | Million ha | Million tonnes |  kg/ha |
| -------------- | ---------: | -------------: | -----: |
| Gujarat        |       0.18 |          13.46 | 74,344 |
| Uttar Pradesh  |       2.79 |         224.25 | 80,244 |

Calculating Gujarat’s yield from the displayed totals gives about 74,778 kg per hectare. That is roughly 434 kg above the published figure. Rounding a relatively small area to the nearest 10,000 hectares makes the reconstructed value sensitive to the last digit. Retain the published yield.

The two cane yields differ by less than 8%. Most of this output gap comes from the extent of cultivation. A mill assessing a specific site can narrow the comparison further by requesting weekly cane arrivals from its collection area and the share recovered as sugar. The national table stops at the crop itself.

## Further reading

- [What a wheat buyer can learn from two close sales totals](/journal/data/wheat-output-and-sales-on-the-prairies-and-in-australia)
- [How AgricultureID handles conflicting official sources](/journal/agricultureid/how-agricultureid-handles-conflicting-official-sources)
