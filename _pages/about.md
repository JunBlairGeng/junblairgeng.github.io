---
layout: default
title: Jun Geng – Computational Geomechanics at Stanford
permalink: /
redirect_from:
  - /about/
  - /about.html
description: Jun Geng develops updated Lagrangian SPH methods at Stanford to model large deformations in soils and rocks, from granular flow to impact.
simulation: true
---

{% assign profile = site.author %}
<main id="main" class="home">
  <header class="bio">
    <div class="wrap bio-inner">
      <div class="bio-heading">
        <div class="bio-name"><h1>{{ profile.name }}</h1>{% if profile.pronouns %}<span>{{ profile.pronouns }}</span>{% endif %}</div>
        <p class="affiliation">{{ profile.bio }} <span>{{ profile.employer }}</span></p>
      </div>
      <div class="portrait">
        <img src="{{ profile.avatar | prepend: '/images/' | relative_url }}" alt="Portrait of {{ profile.name }}" width="1086" height="1448" fetchpriority="high">
      </div>
      <div class="bio-body">
        <p>I study how soils and rocks deform and fail. I work with Professor <a href="https://profiles.stanford.edu/ronaldo-borja">Ronaldo I. Borja</a> to develop particle-based methods for simulating granular flows, landslides and <a href="{{ '/research/' | relative_url }}#tunnels">tunnel collapse</a>.</p>
        <ul class="contact-links" aria-label="Contact and academic profiles">
          <li><a href="mailto:{{ profile.email }}" title="{{ profile.email }}">{% include icon.html name="email" %} Email</a></li>
          <li><a href="{{ profile.googlescholar | escape }}">{% include icon.html name="scholar" %} Google Scholar</a></li>
          <li><a href="{{ profile.orcid }}">{% include icon.html name="orcid" %} ORCID</a></li>
          <li><a href="{{ profile.researchgate }}">{% include icon.html name="researchgate" %} ResearchGate</a></li>
          <li><a href="https://www.linkedin.com/in/{{ profile.linkedin }}">{% include icon.html name="linkedin" %} LinkedIn</a></li>
        </ul>
      </div>
    </div>
  </header>
  <div class="wrap">
    <section id="news" aria-labelledby="news-title">
      <div class="section-heading">
        <h2 id="news-title">News</h2>
        <a href="{{ '/news/' | relative_url }}">All news {% include icon.html name="arrow" %}</a>
      </div>
      {% include news.html limit=4 %}
    </section>
    <section id="research-interests" aria-labelledby="research-title">
      <div class="section-heading">
        <h2 id="research-title">Research</h2>
        <a href="{{ '/research/' | relative_url }}">All research {% include icon.html name="arrow" %}</a>
      </div>
      <div class="feature">
        <div>
          <h3>Simulating granular impact</h3>
          <p>We use smoothed particle hydrodynamics (SPH) to track sand as it flows down a slope and hits a barrier. Our implicit and semi-implicit methods remain stable even when the time step is five times the explicit stability limit.</p>
          <a href="{{ '/research/' | relative_url }}#flume">Compare the simulations {% include icon.html name="arrow" %}</a>
        </div>
        {% include simulation.html key="flume" %}
      </div>
    </section>
    <section class="selections" aria-labelledby="papers-title">
      <div class="section-heading">
        <h2 id="papers-title">Selected publications</h2>
        <a href="{{ '/publications/' | relative_url }}">All publications {% include icon.html name="arrow" %}</a>
      </div>
      {% assign selected = site.publications | where: 'selected', true | sort: 'date' | reverse %}
      {% for item in selected %}
        <article class="entry dated">
          <time datetime="{{ item.date | date: '%Y-%m' }}">{{ item.date | date: "%b %Y" }}</time>
          <div>
            <h3><a href="{{ item.url | relative_url }}">{{ item.title }}</a></h3>
            <p class="venue"><cite>{{ item.venue }}</cite></p>
          </div>
        </article>
      {% endfor %}
    </section>
    <section id="education" aria-labelledby="education-title">
      <div class="section-heading">
        <h2 id="education-title">Education</h2>
      </div>
      <ul class="education-list">
        <li><span>Sep 2023–present</span><strong>PhD in Geomechanics <small>(expected April 2027)</small></strong><span>Stanford University</span></li>
        <li><span>2020–2023</span><strong>MS in Structural Engineering</strong><span>Stanford University</span></li>
        <li><span>2016–2020</span><strong>BEng in Structural Engineering</strong><span>Jilin University</span></li>
      </ul>
    </section>
  </div>
</main>
