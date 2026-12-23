---
slug: 'how-much-of-a-harvest-window-is-shared'
title: 'When overlapping planting dates lead to separate harvests'
subtitle: 'The same pair of crops can share a month of field preparation and have no harvest dates in common'
description: 'Compare herb seasons in Egypt, fennel and strawberries in Algeria and three Welsh onion harvests on North Korea’s east coast using FAO zone records.'
section: 'data'
publicationType: 'ANALYSIS'
status: 'PUBLISHED'
datePublished: '2026-12-23'
publishedTimeUtc: '17:51:22'
authors: ['agricultureid-data']
tags: ['harvest', 'planting', 'herbs', 'Welsh onion', 'seasonality']
geographies: ['Egypt', 'Algeria', 'North Korea']
summary: 'Dill and black cumin share 32 planting dates in the Nile Delta and zero harvest dates. A separate count for each operation changes which crops look like close seasonal neighbours.'
keyPoints:
  [
    'In the Delta, dill and parsley share their entire 108-date harvest window.',
    'The two Algerian coastal zones leave different gaps between strawberries and fennel.',
    'One date connects the third Welsh onion harvest to tobacco on the eastern coast.',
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
    url: https://github.com/wwwpetrohryscom/agricultureid/blob/0ad5dbac1af2e8f9740fc5f6bd55dd7e2553b8b4/data/calendars/fao.ts
    supports: 'Planting and harvest records for DZA001, DZA002, EGY001, PRK003. The date counts and comparisons are AgricultureID calculations.'
related:
  dataPages:
    [
      'egypt-delta-herbs',
      'algeria-fennel-strawberry',
      'north-korea-welsh-onion-tobacco',
      'dill-calendar',
      'black-cumin-calendar',
      'parsley-calendar',
      'purslane-calendar',
      'fennel-calendar',
      'strawberry-calendar',
      'tobacco-calendar',
      'welsh-onion-calendar',
    ]
---

A team booking a harvesting crew for dill in Egypt’s Delta would get a peculiar shortlist by looking at sowing dates. Every planting date for black cumin also falls inside the dill planting window. By the time black cumin harvest opens on April 10, the dill harvest window has been closed for more than three months.

The FAO Crop Calendar makes it possible to count the dates these operations have in common. Put the intervals on a 365-day year, include both endpoints and split a crossing interval at New Year. Compare planting with planting first, then repeat for harvest.

## Four herbs, three different answers

| Delta pair               | Shared planting dates | Shared harvest dates |
| ------------------------ | --------------------: | -------------------: |
| Dill and black cumin     |                    32 |                    0 |
| Dill and parsley         |                   195 |                  108 |
| Dill and purslane        |                    53 |                   47 |
| Black cumin and purslane |                     0 |                   17 |

The purslane result is easy to miss. Its February 15 to September 25 planting interval intersects dill twice. February 15 through 25 contributes eleven dates. August 15 through September 25 adds another 42. A calculation that discards the January side of a crossing window would lose the February contribution.

## How long is the gap on the Algerian coast?

In the western coastal record, strawberries finish July 31 and fennel starts on November 1. August, September and October contribute 92 intervening dates. Farther east, strawberries finish August 31 and fennel opens December 1. That gap has 91 dates. Neither comparison establishes that a particular packhouse sits idle between the two crops.

## The cost of merging three onion seasons

On North Korea’s eastern coast, the tobacco harvest spans June 30 to October 20. The Welsh onion records break down as follows.

| Welsh onion harvest      | Inside the tobacco interval |
| ------------------------ | --------------------------: |
| June 25 to July 20       |                    21 dates |
| August 10 to August 30   |                    21 dates |
| October 20 to October 30 |                      1 date |

Merging the onion periods would produce a continuous line from June 25 through October 30, covering all 113 tobacco dates. The separate records support 43. The other 70 come entirely from the gaps between onion seasons.

These local records were updated in February 2021. To estimate labour demand now, a scheduler would also need current planted area, expected picking rates and the number of people available each week.

## Further reading

- [What a second planting season tells us about harvest](/journal/data/second-seasons-and-missing-harvest-dates)
- [How AgricultureID labels the evidence](/journal/guides/verified-partial-and-not-yet-indexed)
