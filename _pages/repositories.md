---
layout: page
permalink: /repositories/
title: repositories
description: GitHub repositories and profiles maintained by Tran Phuoc Thanh Nhan.
nav: false
nav_order: 4
og_image: /assets/img/profile.jpg
---

<link rel="stylesheet" href="{{ '/assets/css/repositories.css' | relative_url | bust_file_cache }}">

{% if site.data.repositories.github_users %}

## GitHub users

<div class="repositories flex flex-wrap">
  {% for user in site.data.repositories.github_users %}
    {% include repository/repo_user.liquid username=user %}
  {% endfor %}
</div>

---

{% if site.repo_trophies.enabled %}
{% for user in site.data.repositories.github_users %}
{% if site.data.repositories.github_users.size > 1 %}

  <h4>{{ user }}</h4>
  {% endif %}
  <div class="repositories flex flex-wrap">
  {% include repository/repo_trophies.liquid username=user %}
  </div>

---

{% endfor %}
{% endif %}
{% endif %}

{% if site.data.repositories.github_repos %}

## GitHub Repositories

<div class="repositories flex flex-wrap">
  {% for repo in site.data.repositories.github_repos %}
    {% include repository/repo.liquid repository=repo %}
  {% endfor %}
</div>
{% endif %}
