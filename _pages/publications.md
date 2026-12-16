---
layout: default
permalink: /publications/
title: publications
description: Scientific publications by Tran Phuoc Thanh Nhan in Natural Language Processing, Generative AI, RAG, and Multi-Agent Systems.
nav: true
nav_order: 3
og_image: /assets/img/profile.jpg
---

<div class="publication-index site-page" markdown="0">
  <link rel="stylesheet" href="{{ '/assets/css/site-shared.css' | relative_url | bust_file_cache }}">
  <link rel="stylesheet" href="{{ '/assets/css/publication-index.css' | relative_url | bust_file_cache }}">
  <script src="{{ '/assets/js/publication-index.js' | relative_url | bust_file_cache }}" type="module"></script>

  <header class="publication-index__header site-page-header flex flex-wrap">
    <h1>Publications</h1>
    {% if site.data.socials.scholar_userid %}
      <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid | url_encode }}">Google Scholar</a>
    {% endif %}
  </header>

  <div class="publication-index__filter grid">
    {% if site.bib_search %}
      <label for="bibsearch">Filter publications</label>
      {% include bib_search.liquid %}
    {% endif %}
  </div>

  <div class="publications">
    {% capture journal_count %}{% bibliography_count --query @article %}{% endcapture %}
    {% assign journal_count = journal_count | plus: 0 %}
    {% if journal_count > 0 %}
      <section class="publication-index__group" aria-labelledby="journal-publications-title">
        <h2 id="journal-publications-title">Journal Publications</h2>
        {% bibliography --group_by none --query @article %}
      </section>
    {% endif %}

    {% capture conference_count %}{% bibliography_count --query @inproceedings, @conference %}{% endcapture %}
    {% assign conference_count = conference_count | plus: 0 %}
    {% if conference_count > 0 %}
      <section class="publication-index__group" aria-labelledby="conference-publications-title">
        <h2 id="conference-publications-title">Conference Publications</h2>
        {% bibliography --group_by none --query @inproceedings, @conference %}
      </section>
    {% endif %}

    <p class="publication-index__empty" role="status">No publications match your search.</p>

  </div>
</div>
