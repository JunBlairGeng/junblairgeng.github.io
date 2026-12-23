---
layout: archive
title: Sitemap
permalink: /sitemap/
author_profile: true
---

<ul class="index">
  <li><a href="{{ '/' | relative_url }}">Home</a></li>
  {% for link in site.data.navigation.main %}
  <li><a href="{{ link.url | relative_url }}">{{ link.title }}</a></li>
  {% endfor %}
</ul>

<h2>Publications</h2>
<ul class="index">
  {% for item in site.publications reversed %}
  <li><a href="{{ item.url | relative_url }}">{{ item.title }}</a></li>
  {% endfor %}
</ul>

<h2>Teaching</h2>
<ul class="index">
  {% for item in site.teaching reversed %}
  <li><a href="{{ item.url | relative_url }}">{{ item.title }}</a></li>
  {% endfor %}
</ul>

<a href="{{ '/sitemap.xml' | relative_url }}">XML sitemap</a>
