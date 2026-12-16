---
layout: default
permalink: /cv/
title: CV
description: Curriculum vitae of Tran Phuoc Thanh Nhan, Computer Science student and AI researcher focused on NLP, RAG, and Multi-Agent Systems.
nav: true
nav_order: 5
cv_pdf: /assets/pdf/CV.pdf # you can also use external links here
og_image: /assets/img/profile.jpg
---

{% assign cv = site.data.cv.cv %}
{% assign socials = site.data.socials %}
{% assign section_names = 'Experience,Education,Projects,Awards,Skills' | split: ',' %}
{% capture section_links %}

  <ul class="personal-cv__section-links site-list-reset">
    {% for section_name in section_names %}
      <li><a class="inline-block" href="#{{ section_name | slugify }}">{{ section_name }}</a></li>
    {% endfor %}
  </ul>
{% endcapture %}

<div class="personal-cv site-page" markdown="0">
  <link rel="stylesheet" href="{{ '/assets/css/site-shared.css' | relative_url | bust_file_cache }}">
  <link rel="stylesheet" href="{{ '/assets/css/personal-cv.css' | relative_url | bust_file_cache }}">
  <header class="personal-cv__header site-page-header flex flex-wrap">
    <div>
      <h1>{{ cv.name | escape }}</h1>
      <p class="personal-cv__role">Undergraduate Research Assistant · NLP, RAG &amp; Multi-Agent Systems</p>
      <ul class="personal-cv__contact site-list-reset flex flex-wrap" aria-label="Contact and profiles">
        {% if cv.email %}
          <li><a href="mailto:{{ cv.email | escape }}">Email</a></li>
        {% endif %}
        {% if cv.phone %}
          <li><a href="tel:{{ cv.phone | escape }}">Phone</a></li>
        {% endif %}
        {% if socials.scholar_userid %}
          <li><a href="https://scholar.google.com/citations?user={{ socials.scholar_userid | url_encode }}">Google Scholar</a></li>
        {% endif %}
        {% if socials.github_username %}
          <li><a href="https://github.com/{{ socials.github_username | url_encode }}">GitHub</a></li>
        {% endif %}
      </ul>
    </div>
    {% if page.cv_pdf %}
      {% assign pdf_url = page.cv_pdf %}
      {% unless pdf_url contains '://' %}
        {% assign pdf_url = pdf_url | relative_url %}
      {% endunless %}
      <a class="personal-cv__pdf site-btn site-btn--outline" href="{{ pdf_url | escape }}" target="_blank" rel="noopener noreferrer">View CV PDF</a>
    {% endif %}
  </header>

  <details class="personal-cv__jump">
    <summary>Jump to section</summary>
    {{ section_links }}
  </details>

  <div class="personal-cv__layout grid">
    <nav class="personal-cv__toc" aria-label="CV sections">
      {{ section_links }}
    </nav>

    <div class="personal-cv__sections site-divider-list">
      {% for section_name in section_names %}
        {% assign entries = cv.sections[section_name] %}
        <section id="{{ section_name | slugify }}" tabindex="-1">
          <h2>{{ section_name }}</h2>
          {% case section_name %}
            {% when 'Experience', 'Education' %}
              {% for entry in entries %}
                <div class="site-divider-item personal-cv__entry">
                  <h3>{{ entry.position | default: entry.degree | escape }}{% if entry.area %}, {{ entry.area | escape }}{% endif %}</h3>
                  <p>{{ entry.company | default: entry.institution | escape }}</p>
                  <p class="personal-cv__metadata">
                    {{ entry.start_date | slice: 0, 4 }}–{{ entry.end_date | split: '-' | first | escape }}
                    {% if entry.location %} · {{ entry.location | escape }}{% endif %}
                  </p>
                  {% if entry.highlights.size > 0 %}
                    <ul class="personal-cv__highlights">
                      {% for highlight in entry.highlights %}
                        <li>{{ highlight | escape }}</li>
                      {% endfor %}
                    </ul>
                  {% endif %}
                  {% if entry.position == 'Undergraduate Research Assistant' %}
                    <p><a href="{{ '/publications/' | relative_url }}">View publications</a></p>
                  {% endif %}
                </div>
              {% endfor %}
            {% when 'Projects' %}
              {% for project in entries %}
                <div class="site-divider-item personal-cv__entry">
                  <h3>{{ project.name | escape }}</h3>
                  {% if project.summary %}
                    <p>{{ project.summary | escape }}</p>
                  {% endif %}
                  {% if project.highlights.size > 0 %}
                    <ul class="personal-cv__highlights">
                      {% for highlight in project.highlights %}
                        <li>{{ highlight | escape }}</li>
                      {% endfor %}
                    </ul>
                  {% endif %}
                  {% if project.name == 'AskUIT - AI Academic Assistant' %}
                    <p><a href="{{ '/projects/2_askuit/' | relative_url }}">View project</a></p>
                  {% endif %}
                </div>
              {% endfor %}
            {% when 'Awards' %}
              {% assign award_years = entries | group_by_exp: 'award', 'award.date | slice: 0, 4' | sort: 'name' | reverse %}
              {% for award_year in award_years %}
              <div class="site-divider-item personal-cv__entry personal-cv__award-year grid">
                  <h3>{{ award_year.name | escape }}</h3>
                  <ul class="personal-cv__highlights">
                    {% for award in award_year.items %}
                      <li>{{ award.title | escape }}</li>
                    {% endfor %}
                  </ul>
                </div>
              {% endfor %}
            {% when 'Skills' %}
              <ul class="personal-cv__skills site-list-reset">
                {% for skill in entries %}
                  <li><strong>{{ skill.name | escape }}</strong> · {{ skill.keywords | join: ', ' | escape }}</li>
                {% endfor %}
              </ul>
          {% endcase %}
        </section>
      {% endfor %}
    </div>

  </div>
</div>
