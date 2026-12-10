---
layout: page
title: projects
permalink: /projects/
description: An AI assistant for UIT students and a repository of C++ solutions and contest templates.
nav: true
nav_order: 4
og_image: /assets/img/profile.jpg
---

{% assign sorted_projects = site.projects | sort: "importance" %}

<div class="project-index" id="work" markdown="0">
  <link rel="stylesheet" href="{{ '/assets/css/project-index.css' | relative_url | bust_file_cache }}">

  {% for project in sorted_projects %}
    {% assign project_image = project.img | default: '' %}
    <article
      class="project-index__item{% if forloop.first %} project-index__item--featured{% if project_image != '' %} project-index__item--with-preview{% endif %}{% endif %}"
      aria-labelledby="project-{{ forloop.index }}"
    >
      <div>
        <h2 id="project-{{ forloop.index }}">{{ project.title | escape }}</h2>
        {% if project.award %}
          <p class="project-index__award">{{ project.award | escape }}</p>
        {% endif %}
        <p>{{ project.description | escape }}</p>
        {% if project.contribution %}
          <p><strong>My contribution.</strong> {{ project.contribution | escape }}</p>
        {% endif %}
        <ul class="project-index__links" aria-label="Links for {{ project.title | escape }}">
          {% if project.demo_url %}
            <li><a class="project-index__primary" href="{{ project.demo_url | escape }}">Watch demo</a></li>
            <li>
              <a href="{{ project.url | relative_url }}" aria-label="Project details for {{ project.title | escape }}">Project details</a>
            </li>
            {% if project.repository_url %}
              <li><a href="{{ project.repository_url | escape }}">GitHub</a></li>
            {% endif %}
          {% else %}
            {% if project.repository_url %}
              <li><a class="project-index__primary" href="{{ project.repository_url | escape }}">Browse repository</a></li>
            {% endif %}
            <li>
              <a href="{{ project.url | relative_url }}" aria-label="Project details for {{ project.title | escape }}">Project details</a>
            </li>
          {% endif %}
        </ul>
      </div>
      {% if forloop.first and project_image != '' %}
        {% assign image_width = project.image_width | plus: 0 %}
        {% assign image_height = project.image_height | plus: 0 %}
        <img
          class="project-index__preview"
          src="{{ project_image | relative_url }}"
          alt="{{ project.image_alt | escape }}"
          {% if image_width > 0 and image_height > 0 %}
            width="{{ image_width }}"
            height="{{ image_height }}"
          {% endif %}
          loading="lazy"
          decoding="async"
        >
      {% endif %}
    </article>
  {% endfor %}
</div>
