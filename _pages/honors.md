---
layout: default
permalink: /honors/
title: honors
description: Honors, awards, shared-task results, and academic scholarships earned by Tran Phuoc Thanh Nhan.
nav: true
nav_order: 5
og_image: /assets/img/profile.jpg
---

{% assign honors = site.data.honors %}
{% assign award_years = honors.awards | group_by_exp: 'award', "award.date | append: '' | slice: 0, 4" | sort: 'name' | reverse %}
{% assign academic_years = honors.academic_honors | group_by_exp: 'item', "item.date | append: '' | slice: 0, 4" | sort: 'name' | reverse %}

<div class="honors-index site-page" markdown="0">
  <link rel="stylesheet" href="{{ '/assets/css/site-shared.css' | relative_url | bust_file_cache }}">
  <link rel="stylesheet" href="{{ '/assets/css/honors-index.css' | relative_url | bust_file_cache }}">

  <header class="honors-index__header site-page-header">
    <h1>Honors</h1>
    <p>Selected awards, shared-task results, competition prizes, and academic honors.</p>
  </header>

{% if award_years.size > 0 %}

<section class="honors-index__section" aria-labelledby="awards-title">
<h2 id="awards-title">Awards &amp; Competitions</h2>
<div class="honors-index__timeline">
{% for award_year in award_years %}
<div class="site-divider-item honors-index__year">
<h3>{{ award_year.name | escape }}</h3>
<ul class="honors-index__list site-list-reset">
{% for award in award_year.items %}
{% assign raw_date = award.date | append: '' %}
{% if raw_date.size == 7 %}
{% assign display_date = raw_date | append: '-01' | date: '%b %Y' %}
{% else %}
{% assign display_date = raw_date | date: '%b %Y' %}
{% endif %}
<li class="honors-index__item">
<div class="honors-index__item-main">
<span class="honors-index__title">{{ award.title | escape }}</span>
{% if award.link and award.link.url %}
{% assign link_url = award.link.url %}
{% unless link_url contains '://' %}
{% assign link_url = link_url | relative_url %}
{% endunless %}
<a class="honors-index__link" href="{{ link_url | escape }}">{{ award.link.label | default: 'Learn more' | escape }}</a>
{% endif %}
</div>
<time class="honors-index__date" datetime="{{ raw_date | escape }}">{{ display_date | escape }}</time>
</li>
{% endfor %}
</ul>
</div>
{% endfor %}
</div>
</section>
{% endif %}

{% if academic_years.size > 0 %}

<section class="honors-index__section" aria-labelledby="academic-honors-title">
<h2 id="academic-honors-title">Academic Honors &amp; Scholarships</h2>
<div class="honors-index__timeline">
{% for academic_year in academic_years %}
<div class="site-divider-item honors-index__year">
<h3>{{ academic_year.name | escape }}</h3>
<ul class="honors-index__list site-list-reset">
{% for item in academic_year.items %}
<li class="honors-index__item">
<div class="honors-index__item-main">
<span class="honors-index__title">{{ item.title | escape }}</span>
{% if item.link and item.link.url %}
{% assign link_url = item.link.url %}
{% unless link_url contains '://' %}
{% assign link_url = link_url | relative_url %}
{% endunless %}
<a class="honors-index__link" href="{{ link_url | escape }}">{{ item.link.label | default: 'Learn more' | escape }}</a>
{% endif %}
{% if item.institution %}
<span class="honors-index__meta">{{ item.institution | escape }}</span>
{% endif %}
</div>
{% if item.date %}
{% assign raw_date = item.date | append: '' %}
{% if raw_date.size == 7 %}
{% assign display_date = raw_date | append: '-01' | date: '%b %Y' %}
{% else %}
{% assign display_date = raw_date | date: '%b %Y' %}
{% endif %}
<time class="honors-index__date" datetime="{{ raw_date | escape }}">{{ display_date | escape }}</time>
{% endif %}
</li>
{% endfor %}
</ul>
</div>
{% endfor %}
</div>
</section>
{% endif %}

</div>
