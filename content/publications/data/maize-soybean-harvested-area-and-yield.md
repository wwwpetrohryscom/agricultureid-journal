---
slug: 'maize-soybean-harvested-area-and-yield'
title: 'When a larger crop share comes with a smaller harvest'
subtitle: 'Tracking soybean and maize area through five Brazilian states and two Indian states'
description: 'Follow soybean and maize output in Brazil and India, with worked examples of how a crop can gain area share as its harvest falls.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '14:57:42'
authors: ['agricultureid-data']
tags: ['soybeans', 'maize', 'harvested area']
geographies: ['Brazil', 'India']
summary: 'In three Brazilian states soybean area rose and yields fell. Grain maize yields changed places in the south. The Indian comparison shows how extra hectares can offset a fall in yield.'
keyPoints:
  [
    'The soybean share increased in all three Brazilian states examined.',
    'Rio Grande do Sul overtook Paraná on maize yield between the two observations.',
    'Distinguish a harvested crop area from a count of physical fields.',
  ]
sources:
  - id: regional-croppingbr
    title: 'Produção Agrícola Municipal, SIDRA 1612 (JSON)'
    organization: 'IBGE'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://apisidra.ibge.gov.br/values/t/1612/n3/52,51,31,41,43/v/216,214,112/p/2023,2024/c81/2711,2713
    supports: 'State-level soybean and grain maize area, output and yield, 2023 and 2024.'
  - id: regional-foodgrains
    title: 'Agricultural Statistics at a Glance 2023, tables 2.3(b), 2.4(b) and 2.9(b) (PDF)'
    organization: 'Directorate of Economics and Statistics, Government of India'
    sourceType: GOVERNMENT
    accessedAt: '2026-12-23'
    url: https://nccd.gov.in/uploads/Agricultural_Statistics_at_a_Glance_2023_64c3ac54bf.pdf#page=78
    supports: 'Two seasons of foodgrain area and the reported area, yield and harvest of maize and rice.'
related:
  dataPages:
    [
      'brazil-soybean-yields-and-maize-area',
      'parana-rio-grande-do-sul-maize',
      'karnataka-maharashtra-maize',
      'regional-goias',
      'regional-mato-grosso',
      'regional-minas-gerais',
      'regional-parana',
      'regional-rio-grande-do-sul',
      'regional-karnataka',
      'regional-maharashtra',
    ]
---

In 2024 Mato Grosso harvested soybeans on about 371,000 more hectares than in 2023. It also produced roughly six million fewer tonnes. That combination is possible because an area calculation tells us which crops occupied the measured hectares, while the harvest depends on what each hectare produced.

## Separating the two changes

Brazil’s IBGE survey of temporary crops records soybean and grain maize areas separately. Here the denominator is their combined harvested area in each state. A parcel harvested for both crops in a year contributes to both sides of that sum.

| State        | Soybean share 2023 | Share 2024 | Soybean t/ha in 2023 | t/ha in 2024 |
| ------------ | -----------------: | ---------: | -------------------: | -----------: |
| Goiás        |              67.6% |      69.9% |                3.816 |        3.436 |
| Mato Grosso  |              61.7% |      63.6% |                3.708 |        3.109 |
| Minas Gerais |              64.3% |      67.5% |                3.820 |        3.405 |

One way to test the size of the area effect is to hold yield fixed. At the earlier rate of 3.708 tonnes per hectare, the additional soybean area in Mato Grosso would have contributed about 1.37 million tonnes. That is a hypothetical contribution. The recorded harvest instead fell from 44.43 million to 38.40 million tonnes as yield fell across a much larger base.

## A reversal in southern Brazil

| Grain maize       | 2023 t/ha | 2024 t/ha | 2024 share of the pair |
| ----------------- | --------: | --------: | ---------------------: |
| Paraná            |     6.380 |     5.492 |                  32.9% |
| Rio Grande do Sul |     4.855 |     5.641 |                  10.9% |

Paraná retained a much larger maize area. Rio Grande do Sul moved ahead on yield by 149 kg per hectare. An assessment of a storage facility would still need to distinguish harvest windows and collection distances in each state.

## Where a lower yield came with more maize

India’s 2023 statistical compendium provides a useful counterexample. Karnataka’s reported maize yield fell from 3,279 to 3,092 kg per hectare between 2021–22 and 2022–23. The area rose from 1.59 million to 1.91 million hectares. Production increased by about 690,000 tonnes. Maharashtra also harvested more, with smaller increases in both area and yield.

The Indian share uses all foodgrain area as its base. Keep that label with the percentage. Substituting it into the Brazilian two-crop comparison would change the meaning of the result.

## Further reading

- [Three ways to read a regional grain specialization](/journal/data/regional-specialization-in-rice-and-wheat)
- [How AgricultureID verifies agricultural data](/journal/agricultureid/how-agricultureid-verifies-agricultural-data)
- [About AgricultureID Journal](/journal/agricultureid/welcome-to-agricultureid-journal)
