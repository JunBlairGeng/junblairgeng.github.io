---
title: "Implicit and semi-implicit SPH schemes for large deformation problems in geomechanics"
collection: publications
category: manuscripts
permalink: /publication/2026-09-21-implicit-semi-implicit-sph-geomechanics/
date: 2026-09-21
venue: "International Journal for Numerical and Analytical Methods in Geomechanics"
authors:
  - "Geng, J."
  - "Borja, R. I."
bibkey: Geng2026Implicit
doi: "10.1002/nag.70445"
volume: 50
number: 18
pages: "6380-6395"
selected: true
excerpt: "Updated Lagrangian SPH tracks finite deformation as particle neighborhoods change. We test implicit and semi-implicit schemes in column collapse and granular impact."
---

In a collapsing sand column, a particle near the base may barely move while its neighbor travels to the edge of the deposit. Our [updated Lagrangian formulation]({{ '/research/' | relative_url }}#updated-lagrangian) tracks each particle’s deformation from one step to the next as its neighbors change.

<h2 id="time-integration">Implicit time integration</h2>

We solve for the acceleration at the end of each Newmark time step by successive substitution. Each iteration updates particle positions, neighbor lists and stresses. We evaluate the force imbalance at each particle, which lets us correct the accelerations without assembling a global tangent matrix or solving a large linear system.

The semi-implicit version uses the neighbor list at the start of the step and stops after one predictor and one corrector. [Compare the runtimes for both benchmarks]({{ '/research/' | relative_url }}#runtime).

<h2 id="simple-shear">Stress in simple shear</h2>

We use multiplicative elastoplasticity to separate elastic and plastic deformation. In a simple shear test on a hyperelastic specimen, the SPH shear stress closely follows the analytical Hencky solution even at large strains. The hypoelastic model using the Jaumann rate predicts spurious stress reversals.

<figure class="shear">
  <a href="{{ '/assets/media/simple-shear.webp' | relative_url }}"><img src="{{ '/assets/media/simple-shear.webp' | relative_url }}" width="1158" height="954" loading="lazy" alt="Shear stress against nominal shear strain through 1,000 percent. The SPH circles follow the exact hyperelastic curve. The dashed Jaumann curve oscillates and crosses zero."></a>
  <figcaption>Simple shear with a shear modulus of 10 Pa. The circles show the SPH solution and the solid line shows the exact hyperelastic response.</figcaption>
</figure>

<h2 id="deposits">Sand deposits after collapse</h2>

We used a time step five times the explicit Courant-Friedrichs-Lewy (CFL) limit and applied no artificial viscosity. Initializing the semi-implicit predictor with the previous acceleration gave nearly the same deposit as the fully implicit scheme. Starting from zero changed the shape near the front.

<figure class="deposit">
  <a href="{{ '/assets/media/deposit.png' | relative_url }}"><img src="{{ '/assets/media/deposit.png' | relative_url }}" width="880" height="1264" alt="Four deposit profiles at two seconds. The implicit profile and the semi-implicit profile initialized with the previous acceleration are similar. The explicit run shows a more diffuse deposit."></a>
  <figcaption>Right half of the sand deposit at 2 s. The middle panels show how the initial acceleration estimate affects the semi-implicit solution near the runout front.</figcaption>
</figure>

[Watch the column collapse]({{ '/research/' | relative_url }}#granular-flow) or [compare the flume simulations]({{ '/research/' | relative_url }}#flume).
