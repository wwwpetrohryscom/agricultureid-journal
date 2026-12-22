---
slug: observed-estimated-revised-and-forecast
title: Observed, estimated, revised and forecast agricultural data
subtitle: How two identical irrigation figures can tell different stories
description: Learn how to read observed, estimated, revised and forecast agricultural data using FAOSTAT irrigation flags and a USDA corn cost forecast.
section: data
publicationType: DATA_NOTE
dataNature: MIXED
status: CORRECTED
datePublished: '2026-09-01'
dateModified: '2026-12-22'
authors: [agricultureid-data]
tags: [methodology, statistics, provenance, irrigation, FAOSTAT]
summary: An observation records what someone measured or counted. An estimate uses evidence to infer a value. A forecast looks ahead. A revision changes a previously published figure and can apply to any of the other three.
keyPoints:
  - An official statistic can be an estimate. The agency that published it and the method it used are separate questions.
  - The same US irrigation area appears twice in FAOSTAT. One year carries the official flag A and the next carries the imputation flag I.
  - Keep the source flag, reference year, unit and release date with every number you quote.
correctionHistory:
  - date: '2026-12-22'
    note: The original summary attributed all 4,398 irrigation values outside the official category to FAO estimates or imputations. Of those, 1,238 carry X for an external organization and 3,160 carry I for imputation.
updateHistory:
  - date: '2026-12-22'
    note: Added the 2023 and 2024 US records, the conversion to hectares and a checklist for comparing releases.
sources:
  - id: faostat-rl
    title: 'FAOSTAT — Land, Inputs and Sustainability: Land Use'
    organization: Food and Agriculture Organization of the United Nations
    url: https://www.fao.org/faostat/en/#data/RL
    sourceType: INTERGOVERNMENTAL
    accessedAt: '2026-12-22'
    supports: US irrigation records and flag definitions in the AgricultureID extract of 27 August 2026. Counts refer to that extract alone.
  - id: ers-cop
    title: Commodity Costs and Returns
    organization: United States Department of Agriculture — Economic Research Service
    url: https://www.ers.usda.gov/data-products/commodity-costs-and-returns
    sourceType: STATISTICS_AGENCY
    accessedAt: '2026-12-22'
    supports: The 2026F–2027F cost-of-production series for major US field crops. The corn example uses the release held on 27 August 2026.
related:
  dataPages: [climate-and-water, americas-grain-exporters]
---

## What is the difference between observed and estimated data?

A farmer measures the weight of grain in a truck. A survey team uses weights
from a sample of farms to estimate the harvest for a region. The weighbridge
readings are observations. The regional total is an estimate, even if a
national statistics office publishes it as an official figure.

An **imputation** fills a missing value. It is a specific use of estimation.
To see why that distinction matters, follow one item for two consecutive years.

## Two US irrigation records with the same value

In the FAOSTAT Land Use extract retrieved on 27 August 2026, select **United
States of America** and **Agriculture area actually irrigated**. Keep the
published unit, thousands of hectares, until you have read the flag.

- **2023 · 21,503.04 · A.** FAOSTAT identifies this as an official value.
  That flag alone cannot tell us whether every hectare was measured.
- **2024 · 21,503.04 · I.** The receiving agency imputed the value. The
  matching digits do not establish that the area stayed constant in the field.

Multiply 21,503.04 by 1,000 to get **21,503,040 hectares**. A sentence that
preserves the evidence is “FAOSTAT gives an imputed US agricultural area
actually irrigated of 21,503,040 hectares for 2024.” Switching to land
equipped for irrigation would answer a different question about infrastructure.

### What do the FAOSTAT flags mean?

Of the 7,074 irrigation records in this extract, **2,676** are official
(**A**, about 38%), **3,160** are imputed by a receiving agency (**I**) and
**1,238** come from an external organization (**X**). The codebook also
defines **E** for an estimated value. No row in this extract carries E.
The percentages describe the records AgricultureID selected, each counted
once regardless of its area. They tell us nothing about the share of the
world’s irrigated land that was measured directly.

## What makes a number a forecast?

A forecast describes an outcome that was still uncertain when the agency
published it. In the USDA Economic Research Service file retrieved on
27 August 2026, the US total for corn under “Total, costs listed” was
**$935.79 per planted acre for 2026F**. The F marks a forecast. A later
reader still needs that label, even after the crop year ends.

All 306 cost entries in this extract are forecasts for 2026F or 2027F.
To assess accuracy, compare a forecast with a later estimate for the same
crop, geography, cost categories and planted-acre basis.

## How can I tell whether a value was revised?

Hold the reference period fixed and compare two releases. If the agency
changes its figure for the **same year** after receiving late reports, the
new figure is a revision. The two irrigation rows above cover different years,
so they cannot demonstrate a revision.

For a comparison such as cereal yield in the Americas, keep the same indicator
and unit across countries. Then check that the reference year is common to
all four countries. A download date tells you when someone retrieved the
table, even if the harvest happened years earlier.

## What should I save with a figure?

1. Copy the exact item name, geography, reference period and unit.
2. Keep the value and its flag together. Look up the code in that dataset’s legend.
3. Save the source, release identifier and retrieval date. Record any unit conversion.
4. When a later release arrives, check for changes to the value, flag and definition before calculating a trend.
