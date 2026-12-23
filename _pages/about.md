---
title: Computational geomechanics
permalink: /
author_profile: true
redirect_from:
  - /about/
  - /about.html
description: Jun Geng develops particle methods for large deformations in soils and rocks at Stanford University.
simulation: true
---

<p class="intro">I develop smoothed particle hydrodynamics (SPH) methods to simulate how soils and rocks deform and fail.</p>

At Stanford, I work with Professor Ronaldo I. Borja on the stability of particle simulations and the effects of soil variability on tunnel collapse.

<div class="home-links">
  <a href="{{ '/files/Jun_Geng_Curriculum_Vitae.pdf' | relative_url }}">CV (PDF)</a>
  <a href="mailto:{{ site.author.email }}">Email</a>
</div>

<section id="research-interests" class="feature">
  <h2>Granular flow down a flume</h2>
  {% include simulation.html key="flume" %}
  <p>With a time step five times the explicit stability limit, only the implicit and semi-implicit schemes remain stable on impact. <a href="{{ '/research/' | relative_url }}">Explore the simulations</a></p>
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

I began my PhD in September 2023, defended my dissertation in July 2026 and expect to graduate in April 2027. I hold an MS in Structural Engineering from Stanford University and a BEng in Structural Engineering from Jilin University.
