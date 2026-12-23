---
slug: 'identifiers-reports-and-events'
title: 'How many records describe the same event?'
subtitle: 'Separating names, identifiers and published updates in agricultural databases'
description: 'How to avoid counting synonyms as separate plants or follow-up reports as separate events when comparing EPPO, USDA, IPPC and WOAH records.'
section: 'guides'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
authors: ['agricultureid-editorial']
tags: ['public records', 'plant identifiers', 'reporting systems']
summary: 'Matching a name and counting reports are different operations. A transparent comparison records the identifier system and the unit being counted before it combines rows.'
keyPoints:
  [
    'Preserve the original symbol or code alongside the scientific name.',
    'A revised document can describe an existing event.',
    'Report unresolved matches separately from confirmed ones.',
  ]
sources:
  - id: registry-epp
    title: 'EPPO Global Database user guide'
    organization: 'European and Mediterranean Plant Protection Organization'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://gd.eppo.int/media/files/general_user-guide.pdf
    supports: 'Organism record with preferred name and taxonomic context.'
  - id: registry-plant
    title: 'Guide to PLANTS symbols and records'
    organization: 'USDA Natural Resources Conservation Service'
    sourceType: GOVERNMENT
    accessedAt: '2026-12-23'
    url: https://plants.usda.gov/assets/docs/PLANTS_Help_Document_2022.pdf
    supports: 'USDA plant record identified by a symbol.'
  - id: registry-ippc
    title: 'National reporting obligations and pest reports'
    organization: 'International Plant Protection Convention'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://assets.ippc.int/static/media/files/publication/en/2023/09/7.7_NROs_Presentation_for_2023_IPPC_RW_V2023_06_09.pdf
    supports: 'Official national plant health report or update.'
  - id: registry-wahis
    title: 'Animal health data collection and notifications'
    organization: 'World Organisation for Animal Health'
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-23'
    url: https://www.woah.org/en/what-we-do/animal-health-and-welfare/disease-data-collection/
    supports: 'Animal health event notifications and follow-up documents.'
related:
  dataPages: ['eppo-usda-plant-identifiers', 'ippc-woah-official-reports']
  registries:
    ['eppo-global-database', 'usda-plants', 'ippc-pest-reports', 'woah-wahis']
---

An editor receives four links for a weekly agricultural bulletin. Three refer to successive updates about one animal health event. The fourth is a national plant health report. A headline announcing four events would tell readers more than the documents establish.

## First resolve the names

The EPPO Global Database provides a code, a preferred scientific name and information about other names for the same organism. USDA PLANTS uses its own symbols for plant records. An entry from each system can be relevant to the same plant even though the codes look unrelated.

Consider a working list with an accepted name, a synonym and a genus-level reference. The first two may identify a single species. The genus reference is less precise. Treating all three as distinct species overstates the count. Combining them into one species overstates the certainty of the match.

| Input                        | Treatment in a review                     |
| ---------------------------- | ----------------------------------------- |
| Preferred name and code      | Keep the source and taxonomic rank        |
| Synonym linked by the source | Retain the wording that led to the record |
| Genus without species        | Leave the species match open              |

## Then resolve the dates

The International Plant Protection Convention provides a route to official national plant pest reports. The World Organisation for Animal Health describes a notification process that can include follow-up reports. In either system, preserve the reporting authority, document date and any relationship to a previous record.

A monthly count can legitimately rise when a new update appears. The meaning of that increase depends on which column the editor is counting.

| Measure                             | What the four links support            |
| ----------------------------------- | -------------------------------------- |
| Documents reviewed                  | Four documents                         |
| Animal health events in the example | One event described in three documents |
| Plant health reports                | One report to classify separately      |

## A useful sentence for the bulletin

The editor could say that the team reviewed three documents on one animal health event and one separate plant report. That sentence preserves the distinction without asking the reader to interpret a database export.

Keep a reporting cut-off date. A follow-up published next month may change what is known about the event while leaving the number of events unchanged. Report counts alone cannot establish comparative prevalence or absence.

## Further reading

- [Understanding coverage labels](/journal/guides/verified-partial-and-not-yet-indexed)
