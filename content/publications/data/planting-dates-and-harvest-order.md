---
slug: 'planting-dates-and-harvest-order'
title: 'Can planting dates predict which crop comes off first?'
subtitle: 'Cotton and durum wheat show how the order changes between field operations'
description: 'Compare planting and harvest dates for cotton, durum wheat, flax and mustard. Check why a shared planting period can lead to separate harvest windows.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
dateModified: '2026-12-23'
publishedTimeUtc: '20:07:36'
authors: ['agricultureid-data']
tags: ['Cotton', 'Durum wheat', 'Oilseeds', 'Planting dates']
geographies:
  [
    'Senegal',
    'Eritrea',
    'Ethiopia',
    'Algeria',
    'Azerbaijan',
    'Pakistan',
    'Nepal',
    'Bangladesh',
    'Myanmar',
  ]
summary: 'Cotton calendars in Senegal and Eritrea give the same planting dates and separate harvest periods. Durum wheat in Algeria and Ethiopia reverses the pattern. Looking at both operations helps identify which calendar can answer a scheduling question.'
keyPoints:
  [
    'The two selected cotton zones share 31 planting dates and zero harvest dates.',
    'The selected durum wheat records share 51 harvest dates despite separate planting periods.',
    'The second Terai fenugreek season shares 62 planting days and 32 harvest days with local mustard.',
  ]
sources:
  - id: source-fao
    title: Crop Calendar by country, crop and activity
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://data.apps.fao.org/catalog/dataset/crop-calendar-by-country-crop-and-activity
    supports: Source calendar with sowing and harvest activities by crop and zone.
  - id: source-faohelp
    title: Crop Calendar and agroecological zones
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://www.fao.org/sustainable-development-goals-helpdesk/transform/article-detail/crop-calendar/en
    supports: Geographic scope and intended use of the FAO Crop Calendar.
  - id: source-held
    title: Regional calendar records, September 3, 2026 extract
    organization: AgricultureID
    sourceType: AGRICULTUREID
    accessedAt: '2026-12-23'
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/08b0f6b24b2a86cde87f2f749576c25eae492c3c/data/calendars/fao.ts
    supports: 'Planting and harvest records for AZE001, AZE004, BGD001, DZA001, ERI003, ETH003, ETH006, MMR006, NPL001, PAK004, SEN004. The date counts and comparisons are AgricultureID calculations.'
  - id: source-sessions
    title: FAO Crop Calendar local seasons
    organization: Food and Agriculture Organization of the United Nations
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://api-cropcalendar.apps.fao.org/
    supports: Paired sowing and harvest dates for the same crop and zone, checked against the aggregate table.
related:
  dataPages:
    [
      'global-crop-seasonality-matrix',
      'crop-season-comparison-explorer',
      'harvest-calendar-explorer',
      'durum-emmer-ethiopia-algeria-azerbaijan',
      'flax-eritrea-ethiopia-nepal-azerbaijan',
      'cotton-eritrea-senegal-nepal-pakistan',
      'mustard-fenugreek-nepal-bangladesh-myanmar',
      'durum-wheat-calendar',
      'emmer-calendar',
      'flax-calendar',
      'cotton-calendar',
      'mustard-calendar',
      'fenugreek-calendar',
    ]
---

If two regions plant cotton in the same month, when should a buyer ask about the first pick? The Niayes record in Senegal and the moist lowland record in Eritrea agree down to the day on planting. Both open June 15 and close July 15. Their harvest calendars give different answers.

## Keep the two operations separate

| Crop and zones                 | Shared planting days | Shared harvest days |
| ------------------------------ | -------------------: | ------------------: |
| Cotton, SEN004 and ERI003      |                   31 |                   0 |
| Cotton, NPL001 and PAK004      |                   15 |                  17 |
| Durum wheat, DZA001 and ETH003 |                    0 |                  51 |

Senegal’s cotton entry ends October 30. Eritrea starts November 15. The intervening 15 dates include October 31. A third record, the Nepalese Terai, spans October 15 to November 15. It overlaps Senegal for 16 days and Eritrea for just one.

The upper Sindh entry in Pakistan illustrates why a single comparison cannot be applied across all origins. Planting ends June 15, the opening date in Senegal. Their harvest windows nevertheless share all 30 dates of Senegal’s reported period.

## The same harvest after different planting periods

The first durum season in Ethiopia’s sub-moist zone and the Algerian littoral entry both give June 10 to July 30 for harvest. Planting in Ethiopia falls in March and April. The Algerian interval runs from November into January.

Emmer in the humid zone of Ethiopia has a shorter harvest from June 25 to July 20. All 26 dates fit the durum period above. The crop and zone both change. The comparison tells a miller which dates to investigate, while a decision on grain suitability requires separate specifications.

## Check the crop form and season

The Eritrean record labelled flax has an October to November harvest. Ethiopia’s oil flax entry covers those months in full. The more specific label matters for an oilseed enquiry. Ask which form the general record represents before relying on the overlap.

For mustard the Terai and the Bangladesh piedmont share 16 planting days, and their harvest dates do not cross. The second Terai fenugreek sowing spans October 15 to December 15. All 62 dates coincide with local mustard sowing. The two harvests have 32 dates in common.

Each of these calculations uses the reported field windows. Subtracting a regional sowing date from a regional harvest date would mix separate observations. Establishing time to maturity would require dates linked to the same planting and stand.

## Calendar update

On December 23, 2026, we checked the FAO activity export against the local season records. The second Terai fenugreek sowing dates previously left open in this article are now confirmed by the matching [FAO Crop Calendar entry](https://api-cropcalendar.apps.fao.org/). The counts above use the revised dates.

## Further reading

- [Which fruit calendars narrow a buying window?](/journal/data/fruit-calendars-and-local-buying-windows)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
