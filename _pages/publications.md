---
layout: default
permalink: /publications/
title: publications
description: Scientific publications by Tran Phuoc Thanh Nhan in Natural Language Processing, Generative AI, RAG, and Multi-Agent Systems.
nav: true
nav_order: 3
og_image: /assets/img/profile.jpg
---

<div class="publication-index" markdown="0">
  <link rel="stylesheet" href="{{ '/assets/css/publication-index.css' | relative_url | bust_file_cache }}">
  <script src="{{ '/assets/js/publication-index.js' | relative_url | bust_file_cache }}" type="module"></script>

  <header class="publication-index__header">
    <h1>Publications</h1>
    {% if site.data.socials.scholar_userid %}
      <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid | url_encode }}">Google Scholar</a>
    {% endif %}
  </header>

  <div class="publication-index__filter">
    {% if site.bib_search %}
      <label for="bibsearch">Filter publications</label>
      {% include bib_search.liquid %}
    {% endif %}
  </div>

  <div class="publications">
    {% bibliography --group_by type,year --group_order ascending,descending %}
    <p class="publication-index__empty" role="status">No publications match your search.</p>
  </div>
</div>
