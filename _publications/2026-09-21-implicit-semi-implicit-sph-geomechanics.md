---
title: "Implicit and semi-implicit SPH schemes for large deformation problems in geomechanics"
collection: publications
category: manuscripts
permalink: /publication/2026-09-21-implicit-semi-implicit-sph-geomechanics/
date: 2026-09-21
venue: "International Journal for Numerical and Analytical Methods in Geomechanics"
authors: "Geng, J., and Borja, R. I."
doi: "10.1002/nag.70445"
pages: "50(18), 6380-6395"
selected: true
excerpt: "In conventional explicit SPH, the time step needed for stability can be very small."
---

In conventional explicit SPH, the time step needed for stability can be very small. We developed an implicit scheme that updates the particle neighborhoods as part of each iteration. A semi-implicit predictor-corrector reduces the computational cost. We tested both schemes on granular column collapse and flow down an inclined flume.

[Compare the simulations]({{ '/research/' | relative_url }}#granular-flow)

<figure class="deposit">
  <a href="{{ '/assets/media/deposit.png' | relative_url }}"><img src="{{ '/assets/media/deposit.png' | relative_url }}" width="880" height="1264" alt="Four deposit profiles at two seconds. The implicit profile and the semi-implicit profile initialized with the previous acceleration are similar. The explicit run shows a more diffuse deposit."></a>
  <figcaption>Right half of the sand deposit at 2 s. The middle panels show how the initial acceleration estimate affects the semi-implicit solution near the runout front.</figcaption>
</figure>
