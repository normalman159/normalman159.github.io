---
layout: post
title: Paper Published at MAPR 2026
date: 2026-09-18 10:00:00+0700
inline: true
related_posts: false
home_summary: Our paper on retrieval-augmented fine-tuning and reasoning distillation for Vietnamese medical QA was published at MAPR 2026.
---

Our paper, **_Retrieval-Augmented Fine-Tuning with Reasoning Distillation for Vietnamese Medical Question Answering_** (with Huynh Nguyen Phu, Truong Quoc Truong, and Dr. Dang Van Thin), has been published on IEEE Xplore in the proceedings of the *2026 International Conference on Multimedia Analysis and Pattern Recognition (MAPR)* (August 2026).

[Project Page]({{ '/research/vietnamese-medical-qa/' | relative_url }}) · [Paper (IEEE Xplore)](https://doi.org/10.1109/mapr72750.2026.11685790) · [Slides](https://drive.google.com/file/d/1H4KxhlO67FM8jUaFpg5ueok81UVL6ueG/view?usp=sharing) · [Poster](https://drive.google.com/file/d/1iCxNSzCgQhHJ3V532KdEb4PDFi4vSLxv/view?usp=sharing)

We propose a retrieval-augmented fine-tuning (RAFT) pipeline for Vietnamese medical QA that distills Chain-of-Thought rationales from GPT-5 into Llama-3-8B via LoRA. Evaluated on VMHQA using oracle-and-distractor training contexts and a fixed oracle-context protocol for retrieval-independent evaluation, our model achieves:

- **93.64% accuracy** and **93.56% macro-F1** on VMHQA.
- **+18.76 pp** over Provided-Context CoT on Llama-3-8B (74.88% → 93.64%) and **+1.98 pp** over direct supervised fine-tuning (DSF, 91.66% → 93.64%).
- **+6.68 pp** over Provided-Context Llama-3-70B (86.96%), comparing favorably with prior VMHQA results including fine-tuned GPT-4o (90.10%).

Thank you to my co-authors (Huynh Nguyen Phu), my advisor Dr. Dang Van Thin, and the University of Information Technology (UIT), VNU-HCM for their support.

<details>
  <summary>View Slides</summary>
  <iframe
    src="https://drive.google.com/file/d/1H4KxhlO67FM8jUaFpg5ueok81UVL6ueG/preview"
    title="MAPR 2026 presentation slides"
    width="100%"
    style="aspect-ratio: 16 / 9; border: 0;"
    loading="lazy"
    allow="autoplay; fullscreen"
  ></iframe>
</details>

<details>
  <summary>View Poster</summary>
  <iframe
    src="https://drive.google.com/file/d/1iCxNSzCgQhHJ3V532KdEb4PDFi4vSLxv/preview"
    title="MAPR 2026 poster"
    width="100%"
    height="640"
    style="border: 0;"
    loading="lazy"
    allow="autoplay; fullscreen"
  ></iframe>
</details>
