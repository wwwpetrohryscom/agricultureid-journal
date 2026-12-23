---
slug: 'maize-seed-sources-bean-classes'
title: 'Why a seed name needs a supplier and a lot number'
subtitle: 'Two sources of Reid’s Yellow Dent produced different trial entries. Three dry bean seed lots changed the weight of the same order.'
description: 'Track seed sources in New York maize trials, then calculate the pounds needed for 100,000 seeds of HMS Medalist navy, Lariat pinto and Majesty kidney beans.'
section: 'crops'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
authors: ['agricultureid-data']
tags:
  [
    'maize',
    'open-pollinated corn',
    'seed size',
    'navy bean',
    'pinto bean',
    'kidney bean',
  ]
summary: 'Two entries called Reid’s Yellow Dent differed by 13 bushels per acre in a New York catalog. In a separate dry bean trial, the weight of 100,000 seeds varied more than threefold. Both examples show what a name alone can miss.'
keyPoints:
  [
    'The maize catalog keeps entries from different suppliers separate and reports grain at 15.5% moisture.',
    'At the recorded seed counts, 100,000 seeds would weigh 43.5 lb for HMS Medalist and 148.4 lb for Majesty.',
    'The two highest bean yields in the selected rows were closer than the trial’s 5% least significant difference.',
  ]
sources:
  - id: cornell-open-corn
    title: 'Open-Pollinated Corn Varieties, A Descriptive Catalog'
    organization: 'Cornell University'
    sourceType: RESEARCH_INSTITUTION
    accessedAt: '2026-12-23'
    url: https://cpb-us-e1.wpmucdn.com/blogs.cornell.edu/dist/5/8858/files/2020/02/SARE-OP-Catalog.pdf
    supports: 'Smith, Mt. Pleasant and Seiter, 2007. The seed-source list and printed pages 4–6 document plot methods, moisture adjustment and later-maturing entries in New York.'
  - id: ndsu-irrigated-beans-2012
    title: 'Dry Edible Bean, Irrigated Carrington, 2012 Variety Trial Data'
    organization: 'North Dakota State University'
    sourceType: RESEARCH_INSTITUTION
    accessedAt: '2026-12-23'
    url: https://www.ag.ndsu.edu/extension-aben/variety-trials/carrington-rec/2012-trial-results/2012-trial-results-dry-bean-irrigated-carrington/at_download/file
    supports: 'Carrington Research Extension Center, irrigated trial. Individual entries give seeds per pound, mass per 100 seeds, days to physiological maturity and 2012 seed yield.'
related:
  dataPages:
    [
      'reids-yellow-dent-lancaster',
      'navy-pinto-kidney-seed-size',
      'reids-yellow-dent',
      'lancaster-sure-crop',
      'navy-bean',
      'pinto-bean',
      'red-kidney-bean',
    ]
---

## What happens when two suppliers use the same name?

Cornell’s catalog of open-pollinated corn includes more than one source for several varieties. Its authors explain that populations can change as different growers maintain them. The later-maturing group combines observations from one to seven New York environments per entry in 2002–04.

| Catalog entry       | Source      | Grain, bu/acre | Harvest moisture | Stalk lodging |
| ------------------- | ----------- | -------------: | ---------------: | ------------: |
| Reid’s Yellow Dent  | Shumway     |             92 |            30.7% |           44% |
| Reid’s Yellow Dent  | Borries     |             79 |            32.5% |           43% |
| Lancaster Sure Crop | Shumway     |             71 |            32.7% |           71% |
| Lancaster Surecrop  | Green Haven |             43 |            33.3% |           43% |

The Shumway entries were 21 bu/acre apart. Switching the Reid’s entry to Borries reduces the numerical difference from Lancaster Sure Crop to eight. Dropping the supplier column would conceal which comparison had been made.

The catalog adjusts grain yield to 15.5% moisture and lists actual harvest moisture separately. The later group’s yield coefficient of variation was 23.3%. Entries may differ in site coverage. Neither the source of the seed nor its name can explain a yield difference on its own.

## How heavy is an order of 100,000 bean seeds?

At Carrington, North Dakota, an irrigated trial in 2012 recorded seeds per pound as well as yield. The final column below shows an illustrative order size. Divide 100,000 by each seed count and round the result to one decimal place.

| Entry and market class   | Seeds/lb | Yield, lb/acre | Weight of 100,000 seeds, lb |
| ------------------------ | -------: | -------------: | --------------------------: |
| HMS Medalist, navy       |    2,301 |          4,001 |                        43.5 |
| Lariat, pinto            |    1,070 |          4,398 |                        93.5 |
| Majesty, dark red kidney |      674 |          2,753 |                       148.4 |

The heaviest order would weigh just over 3.4 times the lightest. The calculation compares equal counts. Germination, field establishment and the desired stand would enter a separate planting decision.

The 397 lb/acre difference between Lariat and HMS Medalist was smaller than the reported 541 lb/acre least significant difference at the 5% level. Those three rows cannot establish a general yield order for the market classes.

## Keep the purchase record connected to the field

Retain the cultivar, supplier, lot identifier, measured count per unit weight and test date. Carry that identifier into the planting record and the harvest summary. A later comparison can then distinguish a change of cultivar from a change of seed source or package size.
