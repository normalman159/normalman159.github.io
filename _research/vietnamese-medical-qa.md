---
layout: publication-project
title: Retrieval-Augmented Fine-Tuning with Reasoning Distillation for Vietnamese Medical Question Answering
description: Reasoning distillation helps Llama-3-8B use evidence in Vietnamese medical multiple-choice questions when the supplied context also contains distractors.
authors:
  - name: Tran Phuoc Thanh Nhan
    url: /
  - name: Huynh Nguyen Phu
  - name: Truong Quoc Truong
  - name: Dang Van Thin
affiliations:
  - University of Information Technology, Vietnam National University Ho Chi Minh City
venue: MAPR 2026
citation:
  key: nhan2026retrieval
  authors: Nhan, Tran Phuoc Thanh and Huynh, Nguyen Phu and Truong, Truong Quoc and Thin, Dang Van
  booktitle: 2026 International Conference on Multimedia Analysis and Pattern Recognition (MAPR)
  year: 2026
  pages: 19--24
  publisher: IEEE
  doi: 10.1109/mapr72750.2026.11685790
---

## Overview

In Vietnamese medical question answering, a model may receive the passage that supports the correct answer alongside passages about similar topics. The right passage can be present and the model can still choose the wrong answer. We study whether a smaller model can learn to find and use that evidence by training on explanations of how it supports the correct option.

## Method

We adapt **Retrieval-Augmented Fine-Tuning (RAFT)** to VMHQA, a Vietnamese multiple-choice mental health QA dataset. Each training question receives two distractor passages sampled from the supporting contexts of other questions. Its own supporting passage, called the **oracle**, is included in 80% of training examples.

<figure class="publication-pipeline">
  <ol aria-label="Three stages of RAFT training">
    <li>
      <strong>Construct the context</strong>
      <span>Combine two distractors with the oracle when sampled.</span>
    </li>
    <li>
      <strong>Generate rationales</strong>
      <span>Give GPT-5 the question, context, and correct option.</span>
    </li>
    <li>
      <strong>Fine-tune with LoRA</strong>
      <span>Train Llama-3-8B to produce the rationale and answer.</span>
    </li>
  </ol>
  <figcaption>Training pipeline based on Sections III and IV of the paper.</figcaption>
</figure>

GPT-5 sees the same question and passages as the student, plus the correct answer. Its rationale identifies the relevant evidence when present and acknowledges when it is missing. Llama-3-8B learns to generate the rationale and answer, with the training loss applied to those outputs.

## Evaluation

On the **1,007 VMHQA test questions**, each context-based method receives the same three passages for a given question: one oracle and two sampled distractors. This fixed oracle-context protocol measures how well the models use supplied evidence under the same conditions. The zero-context baseline answers from the question alone.

## Results

Table III of the paper reports the following test results for the Llama-3-8B backbone.

| Method                                   | Accuracy   | Macro-F1   |
| ---------------------------------------- | ---------- | ---------- |
| Zero-Context CoT                         | 72.59%     | 72.71%     |
| Provided-Context CoT                     | 74.88%     | 78.73%     |
| Direct fine-tuning with provided context | 91.66%     | 91.59%     |
| **RAFT with reasoning distillation**     | **93.64%** | **93.56%** |

RAFT improved Accuracy by **18.76 percentage points** over Provided-Context CoT and by **1.98 percentage points** over direct fine-tuning on the same backbone.

## Case Study

In the paper's first case study, the supporting passage says care should begin _càng sớm càng tốt_ (“as soon as possible”) and mentions a specialist facility in general terms. The Provided-Context baseline notices the timing phrase but chooses an option that names a specific type of clinician. RAFT selects the option supported by the timing phrase. The example illustrates how a rationale can help the model connect a quote to the answer choices.
