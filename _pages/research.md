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
    <p>I study retrieval, model adaptation, and agent coordination for applied NLP.</p>
    <a href="{{ '/publications/' | relative_url }}">View publications</a>
  </header>

  <section aria-labelledby="research-directions">
    <h2 id="research-directions">Research directions</h2>
    <div class="research-overview__directions grid">
      <article class="site-card flex">
        <h3>Retrieval-Augmented Generation</h3>
        <p>How can language models retrieve the right evidence and ground their answers in it?</p>
        <p class="research-overview__methods">Hybrid search · Document grounding</p>
        <a href="{{ '/blog/2026/rag-research-paper/' | relative_url }}">Read the RAG survey</a>
      </article>
      <article class="site-card flex">
        <h3>Multi-Agent AI Systems</h3>
        <p>How can specialized agents divide work and coordinate on complex information requests?</p>
        <p class="research-overview__methods">Task decomposition · Agent routing</p>
        <a href="{{ '/projects/2_askuit/' | relative_url }}#technical-architecture">See the AskUIT architecture</a>
      </article>
      <article class="site-card flex">
        <h3>NLP and Generative AI Applications</h3>
        <p>How can we adapt and evaluate language models for specific tasks and languages?</p>
        <p class="research-overview__methods">LoRA fine-tuning · Task-level evaluation</p>
        <a href="{{ '/research/vietnamese-medical-qa/' | relative_url }}">Explore the Medical QA study</a>
      </article>
    </div>
  </section>

  <section aria-labelledby="selected-work">
    <h2 id="selected-work">Selected work</h2>
    <div class="research-overview__work">
      <article class="grid site-divider">
        <p class="research-overview__venue">MAPR 2026</p>
        <h3><a href="{{ '/research/vietnamese-medical-qa/' | relative_url }}">Vietnamese Medical Question Answering</a></h3>
        <p>A study of retrieval-augmented fine-tuning and reasoning distillation for Vietnamese medical QA.</p>
      </article>
      <article class="grid site-divider">
        <p class="research-overview__venue">SEApp 2025 · Encouragement Prize</p>
        <h3><a href="{{ '/projects/2_askuit/' | relative_url }}">AskUIT AI Academic Assistant</a></h3>
        <p>A multi-agent assistant that uses hybrid retrieval to help UIT students find academic information.</p>
      </article>
      <article class="grid site-divider">
        <p class="research-overview__venue">SemEval 2026</p>
        <h3><a href="{{ '/publications/' | relative_url }}#nhan-thin-2026-gradient">Multi-Label Hate Speech Detection</a></h3>
        <p>A shared-task submission that uses counterfactual data augmentation to address class imbalance.</p>
      </article>
    </div>
  </section>
</div>
