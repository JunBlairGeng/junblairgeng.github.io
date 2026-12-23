---
title: Computational geomechanics
permalink: /
author_profile: true
redirect_from:
  - /about/
  - /about.html
description: Jun Geng develops updated Lagrangian SPH methods at Stanford to model large deformations in soils and rocks, from granular flow to impact.
simulation: true
---

<p class="intro">I study how soils and rocks deform and fail. At Stanford, I develop updated Lagrangian smoothed particle hydrodynamics (ULSPH) methods with Professor Ronaldo I. Borja.</p>

<section id="research-interests" class="feature">
  <h2>Updated Lagrangian SPH</h2>
  <p>As sand flows down a slope, particles that started side by side can move far apart. We update the reference configuration at each step so that each particle can change neighbors while retaining its deformation history.</p>
  {% include simulation.html key="flume" %}
  <p>In this flume test, our implicit and semi-implicit schemes remain stable without artificial viscosity, even with a time step <strong>five times the explicit stability limit</strong>. At 0.90 s, particles scatter near the barrier in the explicit simulation on the right.</p>
  <a href="{{ '/research/' | relative_url }}#updated-lagrangian">How updated Lagrangian SPH works</a>
</section>

<section class="selections">
  <h2>Selected publications</h2>
  {% assign selected = site.publications | where: 'selected', true | sort: 'date' | reverse %}
  {% for item in selected %}
<article class="entry">
  <h3><a href="{{ item.url | relative_url }}">{{ item.title }}</a></h3>
  <p class="venue"><cite>{{ item.venue }}</cite>{% unless item.category == 'conferences' %}, {{ item.date | date: "%Y" }}{% endunless %}</p>
</article>
  {% endfor %}
  <a href="{{ '/publications/' | relative_url }}">All publications</a>
</section>

## Background

My doctoral research also examines how [variations in soil strength affect tunnel collapse]({{ '/research/' | relative_url }}#tunnels). I began my PhD in September 2023, defended my dissertation in July 2026 and expect to graduate in April 2027. I hold an MS in Structural Engineering from Stanford University and a BEng in Structural Engineering from Jilin University.
