---
layout: about
title: about
permalink: /
description: Homepage of Tran Phuoc Thanh Nhan - NLP, Generative AI, RAG, and Multi-Agent Systems researcher at UIT VNU-HCM.
subtitle: <a href='https://en.uit.edu.vn/'>University of Information Technology - Vietnam National University Ho Chi Minh City</a>.

profile:
  align: right
  image: profile.jpg
  image_circular: true

selected_papers: false
social: true

announcements:
  enabled: false

latest_posts:
  enabled: false
og_image: /assets/img/profile.jpg
---

<div class="home-overview" markdown="0">
  <link rel="stylesheet" href="{{ '/assets/css/home-overview.css' | relative_url | bust_file_cache }}">

  <section class="home-overview__intro" aria-labelledby="home-intro-title">
    <h2 id="home-intro-title">About</h2>
    <p>I am a Computer Science undergraduate researcher at the University of Information Technology (UIT), Vietnam National University Ho Chi Minh City, working with Dr. Dang Van Thin. My work focuses on NLP, generative AI, retrieval-augmented generation, and multi-agent systems. I also lead the AI Team (Gen 6) at Google Developer Group on Campus - UIT.</p>
    <nav class="home-overview__actions" aria-label="Explore my work">
      <a class="home-overview__action home-overview__action--primary" href="{{ '/research/' | relative_url }}">Research</a>
      <a class="home-overview__action" href="{{ '/publications/' | relative_url }}">Publications</a>
      <a class="home-overview__action" href="{{ '/projects/' | relative_url }}">Projects</a>
      <a class="home-overview__action" href="{{ '/cv/' | relative_url }}">CV</a>
    </nav>
  </section>

  <section class="home-overview__section" aria-labelledby="home-focus-title">
    <h2 id="home-focus-title">Research interests</h2>
    <ul class="home-overview__topics">
      <li>Natural Language Processing &amp; Generative AI</li>
      <li>Retrieval-Augmented Generation</li>
      <li>Multi-Agent Systems</li>
      <li>LLM fine-tuning (LoRA)</li>
    </ul>
  </section>

  <section class="home-overview__internship" aria-labelledby="home-internship-title">
    <div>
      <p class="home-overview__eyebrow">Availability</p>
      <h2 id="home-internship-title">Seeking an AI or Software Engineering internship</h2>
      <p>Available from December 2026 (Term 2), with interests in NLP, Generative AI, RAG, Multi-Agent Systems, and LLM fine-tuning.</p>
    </div>
    {% if site.data.socials.email %}
      <a class="home-overview__contact" href="mailto:{{ site.data.socials.email | escape }}">Get in touch</a>
    {% endif %}
  </section>

  <section class="home-overview__section" aria-labelledby="home-work-title">
    <div class="home-overview__section-heading">
      <h2 id="home-work-title">Highlighted work</h2>
      <a href="{{ '/projects/' | relative_url }}">All projects</a>
    </div>
    <div class="home-overview__projects">
      <article class="home-overview__project">
        <p class="home-overview__eyebrow">AI assistant · SEApp 2025 Encouragement Prize</p>
        <h3><a href="{{ '/projects/2_askuit/' | relative_url }}">AskUIT AI Academic Assistant</a></h3>
        <p>A multi-agent chatbot using hybrid-search RAG to answer questions about UIT academic procedures.</p>
      </article>
      <article class="home-overview__project">
        <p class="home-overview__eyebrow">Algorithms · 150+ solutions</p>
        <h3><a href="{{ '/projects/1_project/' | relative_url }}">Competitive Programming Repository</a></h3>
        <p>A collection of C++ solutions and reusable templates across Codeforces, CSES, VNOI, and other platforms.</p>
      </article>
    </div>
  </section>

  {% assign homepage_news = site.news | sort: 'date' | reverse | slice: 0, 3 %}
  {% if homepage_news.size > 0 %}
    <section class="home-overview__section" aria-labelledby="home-news-title">
      <div class="home-overview__section-heading">
        <h2 id="home-news-title">Recent news</h2>
        <a href="{{ '/news/' | relative_url }}">All news</a>
      </div>
      <div class="home-overview__news">
        {% for news_item in homepage_news %}
          <article class="home-overview__news-item">
            <time datetime="{{ news_item.date | date: '%Y-%m-%d' }}">{{ news_item.date | date: '%b %Y' }}</time>
            <div>
              <h3><a href="{{ news_item.url | relative_url }}">{{ news_item.title | default: news_item.home_summary | escape }}</a></h3>
              {% if news_item.home_summary %}
                <p>{{ news_item.home_summary | escape }}</p>
              {% endif %}
            </div>
          </article>
        {% endfor %}
      </div>
    </section>
  {% endif %}
</div>

<section class="publication-index" aria-labelledby="selected-works-title" markdown="0">
  <link rel="stylesheet" href="{{ '/assets/css/publication-index.css' | relative_url | bust_file_cache }}">
  <script src="{{ '/assets/js/publication-index.js' | relative_url | bust_file_cache }}" type="module"></script>
  <header class="publication-index__header">
    <h2 id="selected-works-title">Selected Works</h2>
    <a href="{{ '/publications/' | relative_url }}">All publications</a>
  </header>
  {% include selected_papers.liquid %}
</section>
