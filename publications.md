---
layout: page
title: publications
permalink: /publications/
description: >-
  Publications in reverse chronological order. See also my
  <a href="https://scholar.google.com/citations?user=w3jzUd4AAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer">Google Scholar</a>
  and <a href="https://aclanthology.org/people/akshith-reddy-putta/" target="_blank" rel="noopener noreferrer">ACL Anthology</a> pages.
---
<div class="publications">
{% assign by_year = site.data.publications | group_by: "year" | sort: "name" | reverse %}
{% for group in by_year %}
  <h2 class="year">{{ group.name }}</h2>
  <ol class="bibliography">
    {% for pub in group.items %}
      {% include publication.html pub=pub %}
    {% endfor %}
  </ol>
{% endfor %}
</div>
