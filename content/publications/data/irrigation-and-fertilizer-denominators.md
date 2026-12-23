---
slug: 'irrigation-and-fertilizer-denominators'
title: 'What irrigation and fertilizer ratios leave out'
subtitle: 'An irrigation share in the Mediterranean and a fertilizer ratio in pasture economies answer two different questions about land.'
description: 'Read Spain, Greece and Türkiye’s irrigation shares alongside precipitation, then examine fertilizer ratios for New Zealand, Australia and the Netherlands.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
authors: ['agricultureid-data']
tags:
  [
    'irrigation',
    'precipitation',
    'fertilizer',
    'arable land',
    'Spain',
    'Greece',
    'New Zealand',
  ]
geographies:
  ['Spain', 'Greece', 'Türkiye', 'New Zealand', 'Netherlands', 'Australia']
summary: 'Greece and Spain differ by 16 mm in long-term national precipitation and by nearly eight percentage points in the share of agricultural land irrigated in 2022. The land denominator also matters when interpreting New Zealand’s fertilizer figure.'
keyPoints:
  [
    'The irrigated fraction includes agricultural land beyond arable fields in its denominator.',
    'Repeated precipitation values are long-term averages rather than observations of each growing season.',
    'New Zealand recorded 1,291.13 kg of fertilizer nutrients per arable hectare in 2023. This national ratio cannot set an application rate.',
  ]
sources:
  - id: wdi-ag-lnd-irig-ag-zs
    title: 'World Development Indicators – Agricultural irrigated land (% of total agricultural land)'
    organization: 'World Bank'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/AG.LND.IRIG.AG.ZS
    supports: 'AG.LND.IRIG.AG.ZS definition, units and coverage.'
  - id: archive-ag-lnd-irig-ag-zs
    title: 'Irrigated agricultural land – archived WDI observations (JSON)'
    organization: 'AgricultureID'
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://raw.githubusercontent.com/wwwpetrohryscom/agricultureid/2d2f48f68864bde2e324bdead3acb420a86f1486/data/snapshots/worldbank__AG.LND.IRIG.AG.ZS__2026-07-01.json
    supports: 'World Bank series AG.LND.IRIG.AG.ZS in version 2026-07-01. Numeric rows used for the country calculations.'
  - id: wdi-ag-lnd-prcp-mm
    title: 'World Development Indicators – Average precipitation in depth (mm per year)'
    organization: 'World Bank'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/AG.LND.PRCP.MM
    supports: 'AG.LND.PRCP.MM definition, units and coverage.'
  - id: archive-ag-lnd-prcp-mm
    title: 'Average precipitation – archived WDI observations (JSON)'
    organization: 'AgricultureID'
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://raw.githubusercontent.com/wwwpetrohryscom/agricultureid/2d2f48f68864bde2e324bdead3acb420a86f1486/data/snapshots/worldbank__AG.LND.PRCP.MM__2026-07-01.json
    supports: 'World Bank series AG.LND.PRCP.MM in version 2026-07-01. Numeric rows used for the country calculations.'
  - id: wdi-ag-con-fert-zs
    title: 'World Development Indicators – Fertilizer consumption (kg per hectare of arable land)'
    organization: 'World Bank'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/AG.CON.FERT.ZS
    supports: 'AG.CON.FERT.ZS definition, units and coverage.'
  - id: archive-ag-con-fert-zs
    title: 'Fertilizer consumption – archived WDI observations (JSON)'
    organization: 'AgricultureID'
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://raw.githubusercontent.com/wwwpetrohryscom/agricultureid/2d2f48f68864bde2e324bdead3acb420a86f1486/data/snapshots/worldbank__AG.CON.FERT.ZS__2026-07-01.json
    supports: 'World Bank series AG.CON.FERT.ZS in version 2026-07-01. Numeric rows used for the country calculations.'
  - id: wdi-ag-lnd-arbl-zs
    title: 'World Development Indicators – Arable land (% of land area)'
    organization: 'World Bank'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/AG.LND.ARBL.ZS
    supports: 'AG.LND.ARBL.ZS definition, units and coverage.'
  - id: archive-ag-lnd-arbl-zs
    title: 'Arable land share – archived WDI observations (JSON)'
    organization: 'AgricultureID'
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://raw.githubusercontent.com/wwwpetrohryscom/agricultureid/2d2f48f68864bde2e324bdead3acb420a86f1486/data/snapshots/worldbank__AG.LND.ARBL.ZS__2026-07-01.json
    supports: 'World Bank series AG.LND.ARBL.ZS in version 2026-07-01. Numeric rows used for the country calculations.'
related:
  dataPages:
    [
      'irrigation-spain-greece-turkiye',
      'fertilizer-new-zealand-netherlands-australia',
      'worldbank-ag-lnd-irig-ag-zs',
      'worldbank-ag-lnd-prcp-mm',
      'worldbank-ag-con-fert-zs',
      'worldbank-ag-lnd-arbl-zs',
    ]
  countries:
    ['spain', 'greece', 'turkiye', 'new-zealand', 'netherlands', 'australia']
---

## Do similar precipitation averages imply similar irrigation?

Spain and Greece provide a useful check on that assumption. Their national precipitation means are close enough that a chart of annual depth alone could make them look alike. The irrigation figures show how much information that chart leaves out.

| Country | Mean mm/year | Irrigated %, 2012 | Irrigated %, 2022 | Change, points |
| ------- | -----------: | ----------------: | ----------------: | -------------: |
| Spain   |          636 |             13.01 |             14.26 |           1.25 |
| Greece  |          652 |             18.91 |             22.26 |           3.35 |
| Türkiye |          593 |              8.94 |             12.13 |           3.19 |

The 2022 gap between Greece and Spain was almost eight percentage points. Greece’s share rose by 3.35 points over the decade, Türkiye’s by 3.19 and Spain’s by 1.25. These observations refer to land deliberately supplied with water, including controlled flooding, divided by all agricultural land. A larger area under permanent pasture can affect the fraction even when the irrigated fields are unchanged.

The precipitation record is a long-term average over space and time. The same number appears at both endpoints for all three countries. Subtracting these rows would give zero in each case even if rainfall in the two growing seasons differed substantially.

To investigate water demand, locate the irrigated crops, match their growing periods to local weather and obtain an applied depth or measured volume. The national share cannot tell a water manager how many cubic metres were withdrawn.

## What makes a high fertilizer ratio possible?

| Country     | Arable share of land, % in 2023 | Kg/ha, 2013 | Kg/ha, 2023 |
| ----------- | ------------------------------: | ----------: | ----------: |
| New Zealand |                            1.97 |    1,367.84 |    1,291.13 |
| Netherlands |                           29.97 |      231.13 |      238.02 |
| Australia   |                            4.03 |       72.84 |      102.69 |

The numerator covers agricultural consumption of fertilizer nutrients. The denominator here is narrower than in the irrigation series. Arable land covers less than 2% of New Zealand’s national land in this extract. The series divides the national nutrient quantity by those arable hectares, without identifying which fields received the inputs.

Consider a hypothetical country using 1,000 tonnes of nutrients. With 10,000 arable hectares the result is 100 kg/ha. If the recorded arable area falls to 8,000 hectares and the numerator stays constant, the ratio becomes 125 kg/ha. This example isolates a denominator effect. It does not explain an observed change in any of the three countries.

## Two cutoffs for two questions

The World Development Indicators release dated 1 July 2026 contains precipitation records through 2022 and fertilizer records through 2023. Each table uses dates shared across its own series. Use the archived rows to repeat the calculations with unrounded values. Keep the land definition next to every exported column.
