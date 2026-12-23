---
slug: 'reading-corn-harvests-for-feed'
title: 'How much of a corn harvest can a feed buyer use?'
subtitle: 'How silage, hay and grain categories change the answer in North America and France'
description: 'Compare corn silage yields in Canada and the United States, then follow a French grain series to see which tonnes can enter a feed budget.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '14:57:42'
authors: ['agricultureid-data']
tags: ['corn silage', 'feed supply', 'dry matter']
geographies: ['Canada', 'United-States', 'France']
summary: 'California dedicated most of its harvested corn acres to silage, yet Wisconsin cut a larger tonnage. Comparing a Canadian forage mix or a French grain harvest requires a different denominator.'
keyPoints:
  [
    'Use the same end use on both sides of a yield comparison.',
    'US and Canadian figures have different mass units and area denominators.',
    'Feed planning needs a measured dry matter fraction for each lot.',
  ]
sources:
  - id: regional-silagecanada
    title: 'Principal field crops, table 32-10-0359-01'
    organization: 'Statistics Canada'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3210035901
    supports: 'Provincial corn silage production and yield, and harvested hectares of corn silage and tame hay.'
  - id: regional-silageus
    title: 'Crop Production 2024 Summary, pages 9 and 11 (PDF)'
    organization: 'USDA National Agricultural Statistics Service'
    sourceType: GOVERNMENT
    accessedAt: '2026-12-23'
    url: https://esmis.nal.usda.gov/sites/default/release-files/k3569432s/nk324887m/qn59s0097/cropan25.pdf#page=9
    supports: 'Corn acres harvested for grain and silage, silage output and yield, 2023 and 2024.'
  - id: regional-cropseu
    title: 'Regional crops, apro_cpshr, 2023 and 2024 (JSON)'
    organization: 'Eurostat'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/apro_cpshr?lang=en&time=2023&time=2024&crops=C0000&crops=C1300&crops=C1500&crops=C1110&crops=C1120
    supports: 'Cereal areas and crop production at EU standard humidity, with geographical and product codes.'
related:
  dataPages:
    [
      'canada-silage-corn-and-hay',
      'california-wisconsin-corn-silage',
      'france-grain-maize-yields',
      'regional-british-columbia',
      'regional-manitoba',
      'regional-ontario',
      'regional-quebec',
      'regional-california',
      'regional-wisconsin',
      'regional-centre-val-de-loire',
      'regional-grand-est',
      'regional-nouvelle-aquitaine',
    ]
---

A dairy buying forage needs to know how much usable material will arrive at the feed bunk. A regional corn harvest can point to potential suppliers. Before entering those tonnes in a ration budget, find out what the harvest figure measures.

## Two corn destinations in the US

The USDA annual summary lists corn acres harvested for grain separately from acres cut for silage. Add the two to form the denominator for a silage share. This excludes planted acres that entered neither harvest category.

| State, 2024 | Silage acres | Grain acres | Silage share | US tons per silage acre |
| ----------- | -----------: | ----------: | -----------: | ----------------------: |
| California  |      355,000 |      50,000 |        87.7% |                      26 |
| Wisconsin   |      730,000 |   2,960,000 |        19.8% |                      20 |

California recorded the higher yield and the higher share. Wisconsin’s larger harvested base delivered 14.6 million short tons of silage against 9.23 million in California. The difference of 5.37 million short tons describes a harvest. It tells a buyer little about the tonnage still available for sale.

## A different forage question in Canada

For four provinces we compared silage corn with tame hay, using the areas harvested in Statistics Canada table 32-10-0359-01. The denominator here covers two forage categories. Canadian yields are in metric tonnes per hectare.

| Province, 2024   | Silage share of the pair | Silage t/ha | Silage hectares |
| ---------------- | -----------------------: | ----------: | --------------: |
| British Columbia |                     2.4% |      51.761 |           7,000 |
| Manitoba         |                     8.7% |      34.560 |          44,300 |
| Ontario          |                    13.4% |      39.467 |          93,400 |
| Quebec           |                     9.3% |      34.682 |          63,900 |

The highest provincial yield coincided with the smallest area in the comparison. Converting units alone would still leave the US and Canadian percentages answering different questions.

## What to do with a French maize offer

Eurostat’s C1500 series covers grain maize and corn-cob mix. Nouvelle-Aquitaine produced 3.693 million tonnes in that category in 2024. Counting that figure as whole-plant silage would put the wrong material into the calculation.

For a matched silage offer, request an analysis of dry matter. As an illustrative calculation, 1,000 metric tonnes at 32% dry matter contain 320 tonnes of dry material before losses. At 38% the same delivered mass contains 380. The 60-tonne difference comes from the example moisture assumptions. The regional harvest statistics provide neither of those measurements.

## Further reading

- [What barley acreage leaves out of a supply forecast](/journal/data/barley-area-share-and-yield)
- [How AgricultureID verifies agricultural data](/journal/agricultureid/how-agricultureid-verifies-agricultural-data)
- [About AgricultureID Journal](/journal/agricultureid/welcome-to-agricultureid-journal)
