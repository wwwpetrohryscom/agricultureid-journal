---
slug: verified-partial-and-not-yet-indexed
title: What AgricultureID means by verified, partial and not yet indexed
subtitle: Six words for six different kinds of knowing and not knowing
description: A coverage label on an AgricultureID page is a precise claim about the state of the evidence. This is what each one means and what it deliberately does not mean.
section: guides
publicationType: GUIDE
status: PUBLISHED
datePublished: '2026-09-01'
authors: [agricultureid-editorial]
tags: [coverage, methodology, reading the platform]
summary: 'Not indexed never means does not exist. AgricultureID distinguishes five kinds of absence, because collapsing them into one throws away the only information a reader needs to judge how much weight to put on a gap.'
keyPoints:
  - Absence in the corpus is a statement about the corpus, never about the world.
  - The commonest honest answer is "nobody has looked", and it is labelled as exactly that.
  - A source that was found and could not be read is a different gap from one that was never sought.
dateModified: '2026-12-23'
updateHistory:
  - date: '2026-12-23'
    note: 'Added an example of moving from incomplete evidence to a dated record.'
related:
  dataPages: ['eu-pesticides-france-ephy']
  datasets: []
---

Every coverage cell on AgricultureID carries one of six labels. They look like
degrees of the same thing and they are not — five of them describe an absence,
and the differences between those five are the whole point.

## Verified

The corpus holds records for this layer in this jurisdiction, and the official
source behind them is known, reachable and recorded. This is a claim about
evidence, not about completeness: verified does not mean exhaustive.

## Partial

Records exist, and they do not cover the independent target for this set. The
important word is _independent_. Coverage of United States agricultural
authorities is measured against the fifty states — a list that exists outside the
corpus — not against the states AgricultureID happens to hold. Measuring against
your own data always yields 100%.

## Researched, source inaccessible

Somebody looked, found the official source, and could not read it: a 403, a DNS
failure, a refused connection, a login wall. The thing exists. We cannot get at
it. Twenty-six subnational agricultural authorities sit in this state, and they
are deferred on _access_, not on evidence.

## Researched, source not ingestible

Somebody looked, reached the source, and found it publishes nothing that can be
ingested without guessing. A register that lists product names with no
identifiers, a PDF whose table structure bleeds rows together. Reaching a source
is not the same as being able to use it.

## Not researched

Nobody has looked. This is the commonest honest answer in any young data layer,
and it says nothing whatsoever about whether the thing exists. Treating it as
"there is none" is the single most common misreading of any coverage map,
including ours.

## Not applicable

The subject does not arise here for a stated, recorded structural reason — and the reason
is recorded, so the label cannot be used as a quiet synonym for "we gave up".

## Why not just one word

Because a reader deciding whether to trust a gap needs to know which kind it is.
"No pesticide register recorded for this country" is compatible with: the country
has none; the country has one and nobody has looked; the country has one and it
returns 403 to every request; and the country has one that publishes only scanned
images. Those four situations call for four different next actions.

Collapsing them into "missing" would make the map tidier and would delete the
only part of it that is useful.

## The rule underneath all six

Absence in AgricultureID is always a statement about AgricultureID. Every
coverage page says so in those words. A layer shown as not yet indexed means
nobody has looked — and never that the thing is absent in the world.

## What should change after a second search?

A catalogue entry can change its coverage status without any change in the underlying product. Imagine that a reviewer found a public register in September but could only read its landing page. In December the individual record becomes accessible. The new evidence supports an update to the entry. It gives no reason to infer that registration began in December.

A useful review log preserves the search term, the exact source, the date and the narrowest claim supported by the result. If the name has two possible matches, keep both references until a distinguishing identifier resolves them. A second reader should be able to see what evidence would close the gap.

Related analysis · [How many records describe the same event?](/journal/guides/identifiers-reports-and-events)
