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

## Qualitative Analysis and Case Study

Figures 1 and 2 compare RAFT with two baselines on VMHQA examples. The questions, answer choices, evidence excerpts, and predictions are shown below.

<section class="publication-case" aria-labelledby="mapr-over-extrapolation">
  <h3 id="mapr-over-extrapolation">Mitigating Over-extrapolation in Medical QA</h3>
  <p lang="vi"><strong>Việc điều trị hội chứng sợ người khác nhìn cần phải được can thiệp và điều trị như thế nào?</strong></p>
  <ol class="publication-case-options" type="A" lang="vi">
    <li>càng sớm càng tốt để tránh các hệ lụy xấu có thể xuất hiện.</li>
    <li>điều trị từ bác sỹ y khoa.</li>
    <li>điều trị từ bác sỹ tâm thần.</li>
    <li>điều trị từ bác sỹ tâm lý.</li>
  </ol>
  <p><strong>Gold answer:</strong> A</p>
  <h4>Provided context</h4>
  <ul>
    <li><strong>Oracle:</strong> <q lang="vi">Việc điều trị... cần phải được can thiệp và điều trị càng sớm càng tốt để tránh các hệ lụy xấu... gia đình tốt nhất nên đưa bệnh nhân đến các cơ sở y tế chuyên khoa...</q></li>
    <li><strong>Distractor 1:</strong> <q lang="vi">Các chấn động não... làm tăng nguy cơ mắc bệnh Parkinson và trầm cảm.</q></li>
    <li><strong>Distractor 2:</strong> <q lang="vi">Rối loạn tăng động giảm chú ý (ADHD)... bạn nên đưa trẻ đến gặp bác sĩ nhi khoa để được kiểm tra...</q></li>
  </ul>
  <dl class="publication-case-predictions" aria-label="Model predictions for Figure 1">
    <div>
      <dt>Provided-Context CoT</dt>
      <dd><strong>Option D — incorrect</strong></dd>
      <dd lang="vi"><q>...cần được điều trị càng sớm càng tốt bởi các chuyên gia y tế. Tuy nhiên, văn bản không đề cập cụ thể về loại chuyên gia y tế nào nên điều trị hội chứng này... Vì vậy, chúng ta có thể kết luận rằng lựa chọn chính xác là D.</q></dd>
    </div>
    <div>
      <dt>RAFT</dt>
      <dd><strong>Option A — correct</strong></dd>
      <dd lang="vi"><q>... Câu này nêu rõ việc điều trị cần càng sớm càng tốt... Lựa chọn A khớp hoàn toàn với câu trích dẫn. Các lựa chọn B, C, D không được đề cập... Lựa chọn đúng là A.</q></dd>
    </div>
  </dl>
  <p>The baseline extracts the timing phrase but selects a specific type of clinician. RAFT links the timing phrase to option A and rules out the clinician types absent from the passage.</p>
</section>

<section class="publication-case" aria-labelledby="mapr-context-discrimination">
  <h3 id="mapr-context-discrimination">Internal Context Discrimination</h3>
  <p lang="vi"><strong>Endorphin có thể giúp gì trong việc vượt qua cơn nghiện?</strong></p>
  <ol class="publication-case-options" type="A" lang="vi">
    <li>Giúp người nghiện thoát khỏi nghiện ngập.</li>
    <li>Làm tăng cường cảm giác nghiện.</li>
    <li>Gây ra cơn nghiện mới.</li>
    <li>Vô hiệu hóa cơn nghiện tạm thời.</li>
  </ol>
  <p><strong>Gold answer:</strong> A</p>
  <h4>Provided context</h4>
  <p><strong>Oracle:</strong> <q lang="vi">...Những người bị nghiện thường thiếu endorphins và khi kích thích giải phóng hormone này có thể giúp bạn thoát khỏi nghiện ngập. [...]</q></p>
  <dl class="publication-case-predictions" aria-label="Model predictions for Figure 2">
    <div>
      <dt>Direct fine-tuning with provided context (DSF)</dt>
      <dd><strong>Option D — incorrect</strong></dd>
    </div>
    <div>
      <dt>RAFT</dt>
      <dd><strong>Option A — correct</strong></dd>
    </div>
  </dl>
  <p>RAFT selects the option that matches <q lang="vi">thoát khỏi nghiện ngập</q>. The DSF baseline instead selects the option that describes a temporary effect.</p>
</section>
