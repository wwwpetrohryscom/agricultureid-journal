---
slug: 'barley-area-share-and-yield'
title: 'What barley acreage leaves out of a supply forecast'
subtitle: 'Separating yield, crop mix and the size of the barley harvest in Australia, Germany and Spain'
description: 'See why barley area, yield and harvest volume give different answers in four Australian states, four German states and two Spanish regions.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '14:57:42'
authors: ['agricultureid-data']
tags: ['barley', 'cereal area', 'grain procurement']
geographies: ['Australia', 'Germany', 'Spain']
summary: 'Victoria harvested more barley than South Australia on less land. In Spain both regions harvested more grain after cutting their barley area. A supply estimate needs to account for both changes.'
keyPoints:
  [
    'Measure the area of barley and the area used as the denominator separately.',
    'A small land base can carry a high yield and still supply a small volume.',
    'Check sampling flags before comparing closely spaced estimates.',
  ]
sources:
  - id: regional-barley21
    title: 'Agricultural Commodities, Australia, 2020–21 (XLSX)'
    organization: 'Australian Bureau of Statistics'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://www.abs.gov.au/statistics/industry/agriculture/agricultural-commodities-australia/2020-21/AGCDCASGS202021.xlsx
    supports: 'State wheat and barley area, barley production and sampling flags in Table 1.'
  - id: regional-barley22
    title: 'Agricultural Commodities, Australia, 2021–22 (XLSX)'
    organization: 'Australian Bureau of Statistics'
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-23'
    url: https://www.abs.gov.au/statistics/industry/agriculture/agricultural-commodities-australia/2021-22/AGCDCNAT_STATE202122.xlsx
    supports: 'State wheat and barley area, barley production and sampling flags in Table 1.'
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
      'australian-barley-yield-and-area',
      'germany-regional-barley-yields',
      'aragon-castilla-leon-barley',
      'regional-queensland',
      'regional-south-australia',
      'regional-tasmania',
      'regional-victoria',
      'regional-bavaria',
      'regional-lower-saxony',
      'regional-mecklenburg-vorpommern',
      'regional-north-rhine-westphalia',
      'regional-aragon',
      'regional-castilla-y-leon',
    ]
---

A maltster with room for one more supplier might start by looking for the region with the highest barley yield. In the Australian Bureau of Statistics figures for 2021–22 that rule would point to Tasmania among the four states examined here. Victoria harvested nearly 95 times as much barley. The difference matters when a contract calls for repeated deliveries.

## From hectares to available tonnes

The Australian workbooks give area and production for barley and wheat grown for grain. Divide barley tonnes by barley hectares for an average yield. To see the crop’s place alongside wheat, divide barley hectares by the sum of those two areas.

| State, 2021–22  | Barley share of the pair |  t/ha | Thousand tonnes |
| --------------- | -----------------------: | ----: | --------------: |
| Victoria        |                    37.6% | 2.609 |         2,270.5 |
| South Australia |                    32.6% | 2.212 |         2,145.6 |
| Queensland      |                    18.1% | 2.977 |           617.3 |
| Tasmania        |                    31.6% | 5.574 |            24.0 |

Tasmania’s barley area was about 4,300 hectares. The bureau flags its barley and wheat areas with relative standard errors between 10% and just under 25%. A one-point difference in the two-crop share between Tasmania and South Australia gives little basis for separating them on specialization.

## Which part of the calculation moved?

Eurostat lets us broaden the denominator to all cereals grown for grain, including seed. The following calculations use this wider base throughout. The shares cannot be carried across from the Australian table.

| Region                 | Barley share 2023 | Share 2024 | Harvest change, thousand tonnes |
| ---------------------- | ----------------: | ---------: | ------------------------------: |
| Lower Saxony           |             21.0% |      26.2% |                           +72.0 |
| North Rhine-Westphalia |             25.8% |      29.6% |                          −140.3 |
| Aragon                 |             52.3% |      48.4% |                          +483.5 |
| Castilla y León        |             41.0% |      37.3% |                        +1,248.2 |

In both German states the barley share increased. Lower Saxony gained enough hectares to offset a lower yield. In North Rhine-Westphalia, the extra 6,700 hectares could not offset the drop from 8.009 to 6.763 tonnes per hectare.

Both Spanish regions reduced barley area. Castilla y León more than doubled its yield, from 2.045 to 4.193 tonnes per hectare. That was enough to lift its harvest by almost 87%.

## What belongs in the tender

Ask each prospective supplier for the amount of the required grade available in each delivery month. Retain the regional volumes as a check on scale. The fraction meeting a maltster’s specifications remains a separate measurement, even when area and yield are known precisely.

## Further reading

- [How much of a corn harvest can a feed buyer use?](/journal/data/reading-corn-harvests-for-feed)
- [How AgricultureID verifies agricultural data](/journal/agricultureid/how-agricultureid-verifies-agricultural-data)
- [About AgricultureID Journal](/journal/agricultureid/welcome-to-agricultureid-journal)
