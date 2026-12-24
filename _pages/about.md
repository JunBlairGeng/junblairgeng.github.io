---
layout: default
title: Jun Geng – Computational Geomechanics at Stanford
permalink: /
redirect_from:
  - /about/
  - /about.html
description: Jun Geng develops updated Lagrangian SPH methods at Stanford to model large deformations in soils and rocks, from granular flow to impact.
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
        <p>I study how soils and rocks deform and fail. At Stanford, I develop updated Lagrangian smoothed particle hydrodynamics (ULSPH) methods with Professor <a href="https://profiles.stanford.edu/ronaldo-borja">Ronaldo I. Borja</a> to simulate granular flows, landslides and <a href="{{ '/research/' | relative_url }}#tunnels">tunnel collapse</a>.</p>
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
    <section id="research-interests" aria-labelledby="research-title">
      <div class="section-heading">
        <h2 id="research-title">Featured research</h2>
        <a href="{{ '/research/' | relative_url }}">All research {% include icon.html name="arrow" %}</a>
      </div>
      <div class="feature">
        <div class="feature-intro">
          <h3>Updated Lagrangian SPH</h3>
          <p>We track large deformations by using the latest particle positions as the reference for each new time step. As sand spreads, each particle retains its loading history even when its neighbors change.</p>
        </div>
        {% assign mapping = '/assets/media/updated-lagrangian-mapping.png' | relative_url %}
        <figure class="feature-mapping">
          <a href="{{ mapping }}" aria-label="Open the full-size updated Lagrangian mapping diagram">
            <img src="{{ mapping }}" width="1122" height="506" alt="The same material point and its neighborhood in the reference configuration on the left and the current configuration on the right.">
          </a>
          <figcaption>The relative deformation gradient <b><var>f</var></b> describes the local stretch and rotation as the particle moves from <var>x</var><sub>n</sub> to <var>x</var>. <a href="{{ '/research/' | relative_url }}#updated-lagrangian">How the method works</a></figcaption>
        </figure>
        <div class="feature-results">
          <table class="benchmarks">
            <caption>Runtime on the same workstation</caption>
            <thead>
              <tr><th scope="col">Test</th><th scope="col">Explicit</th><th scope="col">Semi-implicit</th><th scope="col">Speedup</th></tr>
            </thead>
            <tbody>
              {% assign tests = "column,flume" | split: "," %}
              {% for key in tests %}
                {% assign test = site.data.simulations[key] %}
                <tr>
                  <th scope="row">{{ test.benchmark }}</th>
                  <td>{{ test.minutes.explicit }} min</td>
                  <td>{{ test.minutes.semi_implicit }} min</td>
                  <td><strong>{% include speedup.html test=test %}</strong></td>
                </tr>
              {% endfor %}
            </tbody>
          </table>
          <p class="timing-note">Explicit at 1× CFL, semi-implicit at 5× CFL.</p>
          <a href="{{ '/research/' | relative_url }}#flume">Compare the simulations {% include icon.html name="arrow" %}</a>
        </div>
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
            {% include paper.html paper=item dated=true compact=true %}
          </div>
        </article>
      {% endfor %}
    </section>
    <section id="news" aria-labelledby="news-title">
      <div class="section-heading">
        <h2 id="news-title">News</h2>
        <a href="{{ '/news/' | relative_url }}">All news {% include icon.html name="arrow" %}</a>
      </div>
      {% include news.html limit=4 %}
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
