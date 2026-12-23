---
slug: 'national-records-and-eu-catalogues'
title: 'How national records fit into EU agricultural databases'
subtitle: 'Following two different paths between EU and French agricultural records'
description: 'Trace an EU active substance to a French product record and a French variety listing to the European catalogue without confusing their scope.'
section: 'guides'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
authors: ['agricultureid-editorial']
tags: ['EU catalogues', 'France', 'variety listing', 'product records']
summary: 'A French product search and a variety search can move in opposite directions between national and EU sources. The subject of each entry determines which record to consult next.'
keyPoints:
  [
    'Identify the object of each regulatory decision.',
    'Look for a French product reference when a supplier cites a substance.',
    'Pair species with denomination when checking varieties.',
  ]
sources:
  - id: registry-eup
    title: 'Scope of the EU Pesticides Database'
    organization: 'European Commission'
    sourceType: GOVERNMENT
    accessedAt: '2026-12-23'
    url: https://food.ec.europa.eu/plants/pesticides/eu-pesticides-database_en
    supports: 'EU-level substance status and linked regulatory information.'
  - id: registry-fr
    title: 'Searching E-Phy by product or AMM'
    organization: 'ANSES'
    sourceType: GOVERNMENT
    accessedAt: '2026-12-23'
    url: https://ephy.anses.fr/conseils-ephy/quelques-conseils-de-recherche
    supports: 'French product matches and their displayed status.'
  - id: registry-euv
    title: 'Agricultural and vegetable variety catalogues'
    organization: 'European Commission'
    sourceType: GOVERNMENT
    accessedAt: '2026-12-23'
    url: https://food.ec.europa.eu/plants/plant-reproductive-material/plant-variety-catalogues-databases-information-systems_en
    supports: 'European catalogue information compiled from national listings.'
  - id: registry-gev
    title: 'France’s official catalogue of cultivated varieties'
    organization: 'GEVES'
    sourceType: GOVERNMENT
    accessedAt: '2026-12-23'
    url: https://www.geves.fr/catalogue/
    supports: 'National variety information and associated published orders.'
related:
  dataPages: ['eu-pesticides-france-ephy', 'eu-variety-portal-french-catalogue']
  registries:
    [
      'eu-pesticides-database',
      'anses-ephy',
      'eu-plant-variety-portal',
      'geves-catalogue-officiel',
    ]
---

A reader has two documents on the desk. One is a European entry for an active substance. The other is a French order listing a plant variety. Both relate to agricultural markets, yet they point the reviewer in different directions.

## From a substance to a named product

The European Commission’s pesticide database includes an active substance section. That is a useful starting point for a question about the substance itself. A buyer checking a branded product in France needs to identify the corresponding French entry.

ANSES explains that E-Phy accepts a product name, part of a name or an AMM number. The search also considers secondary names. Two names on a supplier list can therefore lead to the same reference product.

| Starting evidence     | Field still needed                           |
| --------------------- | -------------------------------------------- |
| EU substance entry    | Name and identifier of the French product    |
| Secondary trade name  | Reference product returned by E-Phy          |
| French product record | Relevant decision and dates for that product |

## From a French variety to the European catalogue

Here the national listing can be the starting point. GEVES provides access to the French catalogue and the official orders associated with listings. The European Commission describes how common catalogues for agricultural and vegetable species draw on national catalogues.

Suppose a supplier offers a vegetable variety under a name that also appears in a cereal search. Preserve the French species and denomination together. Check the European entry within the corresponding crop group before deciding the two references concern the same variety.

| Check                        | Reason                                      |
| ---------------------------- | ------------------------------------------- |
| Species and denomination     | A shared spelling can hide a different crop |
| National order and date      | The document records a particular change    |
| European catalogue consulted | Scope and publication timing can differ     |

## What should go into a comparison table?

Use one row per subject. In the first example, the substance and formulated product need different identifiers. In the second, the reviewer is investigating whether two catalogues describe the same variety.

Leave one field open for the claim that remains unverified. For a seed buyer that might be the identity of the lot actually delivered. A pair of catalogue entries cannot answer that question.

## Further reading

- [EU approval of bixlozone](/journal/regulations/bixlozone-approved-in-the-eu)
- [Checking variety identity](/journal/research/a-variety-name-is-not-a-variety-identity)
