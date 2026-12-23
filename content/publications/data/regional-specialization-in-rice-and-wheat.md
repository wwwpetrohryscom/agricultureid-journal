---
slug: 'regional-specialization-in-rice-and-wheat'
title: 'Three ways to read a regional grain specialization'
subtitle: 'Reading crop concentration, yield and harvest size across rice, durum and common wheat regions'
description: 'Compare Punjab and Madhya Pradesh rice, Italian durum and common wheat in France and Lublin to see why specialization and yield can diverge.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '14:57:42'
authors: ['agricultureid-data']
tags: ['durum wheat', 'rice', 'regional specialization']
geographies: ['India', 'Italy', 'France', 'Poland']
summary: 'A crop can occupy almost all cereal hectares without leading on yield. Three regional examples show how to read crop concentration, harvest size and the effect of a changing denominator.'
keyPoints:
  [
    'Rice occupied a larger share of foodgrain area in Punjab than in Madhya Pradesh.',
    'Sicily had the highest durum share among three Italian regions.',
    'A shrinking cereal denominator helped lift the wheat share in Lublin.',
  ]
sources:
  - id: regional-foodgrains
    title: 'Agricultural Statistics at a Glance 2023, tables 2.3(b), 2.4(b) and 2.9(b) (PDF)'
    organization: 'Directorate of Economics and Statistics, Government of India'
    sourceType: GOVERNMENT
    accessedAt: '2026-12-23'
    url: https://nccd.gov.in/uploads/Agricultural_Statistics_at_a_Glance_2023_64c3ac54bf.pdf#page=78
    supports: 'Two seasons of foodgrain area and the reported area, yield and harvest of maize and rice.'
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
      'madhya-pradesh-punjab-rice',
      'italian-durum-wheat-specialization',
      'france-lublin-common-wheat-spelt',
      'regional-madhya-pradesh',
      'regional-punjab',
      'regional-emilia-romagna',
      'regional-lombardy',
      'regional-sicily',
      'regional-hauts-de-france',
      'regional-normandie',
      'regional-lublin',
    ]
---

A regional grain profile can answer three practical questions. How much of the area is devoted to the crop? What was harvested per hectare? How much material did the region produce? Switching between those questions can change which region looks most promising.

## Rice area and rice output in India

The 2023 edition of Agricultural Statistics at a Glance lists rice and total foodgrains in separate tables. Using the same state and crop year in both gives the following results.

| State, 2022–23 | Rice area, million ha | Share of foodgrain area | Rice kg/ha | Million tonnes |
| -------------- | --------------------: | ----------------------: | ---------: | -------------: |
| Madhya Pradesh |                  3.41 |                   18.7% |      2,057 |           7.02 |
| Punjab         |                  3.10 |                   45.9% |      4,193 |          12.99 |

Madhya Pradesh recorded more rice hectares. Punjab’s yield was just over double, and the state produced almost six million additional tonnes. Comparing water productivity would require a further input, the volume of water used on those hectares during the same season.

## A concentrated crop in Sicily

Eurostat’s durum wheat series isolates a particular grain. Its reference area here is all cereals grown for grain, including seed. That is a different base from India’s foodgrain total.

| Italian region, 2024 | Durum share | Calculated t/ha | Thousand tonnes |
| -------------------- | ----------: | --------------: | --------------: |
| Sicily               |       94.0% |           2.766 |          767.70 |
| Emilia-Romagna       |       23.0% |           5.737 |          398.95 |
| Lombardy             |        5.0% |           4.870 |           79.43 |

Emilia-Romagna delivered more than twice Sicily’s yield. Sicily’s much larger durum area kept its harvest ahead. A pasta mill looking for qualified grain would next ask how much of that harvest met its protein and quality specifications.

## When the denominator moves faster

Lublin offers a third pattern. Between 2023 and 2024 its common wheat and spelt area fell from 313,480 to 305,950 hectares. Total cereal area contracted faster, from 717,880 to 692,370 hectares. The crop’s share rose from 43.7% to 44.2% even as the hectares and harvest declined.

In Hauts-de-France and Normandie both the wheat area and its share fell. To reproduce the comparison, use C1110 throughout and keep the territorial codes. The French regions are broader statistical units than Lublin. Comparing their shares can describe the crop mix, while a procurement study still needs a common radius around the receiving point.

## Further reading

- [When a larger crop share comes with a smaller harvest](/journal/data/maize-soybean-harvested-area-and-yield)
- [How AgricultureID verifies agricultural data](/journal/agricultureid/how-agricultureid-verifies-agricultural-data)
- [About AgricultureID Journal](/journal/agricultureid/welcome-to-agricultureid-journal)
