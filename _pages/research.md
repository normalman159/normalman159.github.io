---
layout: default
title: research
permalink: /research/
description: Research directions and selected work by Tran Phuoc Thanh Nhan in NLP, Generative AI, RAG, and Multi-Agent Systems.
nav: true
nav_order: 2
og_image: /assets/img/profile.jpg
---

<div class="research-overview site-page" markdown="0">
  <link rel="stylesheet" href="{{ '/assets/css/site-shared.css' | relative_url | bust_file_cache }}">
  <link rel="stylesheet" href="{{ '/assets/css/research-overview.css' | relative_url | bust_file_cache }}">

  <header class="research-overview__header site-page-header">
    <h1>Research</h1>
    <p>My research focuses on retrieval-augmented fine-tuning, reasoning distillation, and multi-agent coordination for specialized and low-resource NLP.</p>
  </header>

  <section aria-labelledby="research-directions">
    <h2 id="research-directions">Research directions</h2>
    <div class="research-overview__directions">
      <article class="site-card">
        <h3>Retrieval-Augmented Generation &amp; Grounding</h3>
        <p>How can language models filter noisy retrieved contexts, extract reliable evidence, and stay factually grounded?</p>
        <p class="research-overview__methods">RAFT · Hybrid search · Distractor filtering</p>
      </article>

      <article class="site-card">
        <h3>Domain Adaptation &amp; Reasoning Distillation</h3>
        <p>How can compact open-source models learn strong domain reasoning for specialized and low-resource languages?</p>
        <p class="research-overview__methods">LoRA fine-tuning · CoT distillation · Vietnamese NLP</p>
      </article>

      <article class="site-card">
        <h3>Multi-Agent AI Systems</h3>
        <p>How can specialized agents decompose complex queries, route tools, and verify intermediate outputs reliably?</p>
        <p class="research-overview__methods">Task decomposition · Agent routing · Workflow evaluation</p>
      </article>
    </div>
  </section>
</div>

<section class="publication-index site-page" aria-labelledby="selected-works-title" markdown="0">
  <link rel="stylesheet" href="{{ '/assets/css/publication-index.css' | relative_url | bust_file_cache }}">
  <script src="{{ '/assets/js/publication-index.js' | relative_url | bust_file_cache }}" type="module"></script>
  <header class="publication-index__header site-page-header">
    <h2 id="selected-works-title">Selected Works</h2>
    <a href="{{ '/publications/' | relative_url }}">All publications</a>
  </header>
  {% include selected_papers.liquid %}
</section>
