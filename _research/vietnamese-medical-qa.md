---
layout: publication-project
title: Retrieval-Augmented Fine-Tuning with Reasoning Distillation for Vietnamese Medical Question Answering
description: Reasoning distillation helps Llama-3-8B use evidence in Vietnamese medical multiple-choice questions when the supplied context also contains distractors.
abstract: 'Medical question answering (QA) plays a crucial role in clinical decision support, yet robust performance requires models to effectively distinguish relevant evidence from topically similar distractors within retrieved contexts. Existing Vietnamese medical QA benchmarks, however, focus exclusively on zero-shot evaluation, leaving this capability underexplored. In this work, we propose a retrieval-augmented fine-tuning (RAFT) pipeline for Vietnamese medical QA that explicitly teaches models to filter distractors and extract clinically relevant evidence. Our approach distills Chain-of-Thought (CoT) rationales from a large language model into a smaller model via Low-Rank Adaptation (LoRA), using oracle-and-distractor contexts constructed from VMHQA. To enable precise evaluation of reading comprehension independent of retrieval quality, we further introduce a fixed oracle-context protocol that isolates context utilization ability. Experimental results show that our fine-tuned LLaMA-3-8B achieves 93.64% accuracy and 93.56% macro-F1, outperforming the provided-context baseline by 18.76% and surpassing zeroshot LLaMA-3-70B. Evaluated under these optimal evidence conditions, our model demonstrates reasoning capabilities highly competitive with prior results on VMHQA, including fine-tuned GPT-4o (90.10%). Qualitative analysis further indicates that CoT distillation reduces context-induced hallucinations and improves robustness to distractors.'
authors:
  - name: Tran Phuoc Thanh Nhan
    url: /
  - name: Huynh Nguyen Phu
  - name: Truong Quoc Truong
  - name: Dang Van Thin
affiliations:
  - University of Information Technology, Vietnam National University Ho Chi Minh City
venue: 2026 International Conference on Multimedia Analysis and Pattern Recognition (MAPR).
resources:
  - label: Slide
    url: https://drive.google.com/file/d/1H4KxhlO67FM8jUaFpg5ueok81UVL6ueG/view?usp=sharing
  - label: Poster
    url: https://drive.google.com/file/d/1iCxNSzCgQhHJ3V532KdEb4PDFi4vSLxv/view?usp=sharing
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
    <li class="site-card">
      <strong>Construct the context</strong>
      <span class="block">Combine two distractors with the oracle when sampled.</span>
    </li>
    <li class="site-card">
      <strong>Generate rationales</strong>
      <span class="block">Give GPT-5 the question, context, and correct option.</span>
    </li>
    <li class="site-card">
      <strong>Fine-tune with LoRA</strong>
      <span class="block">Train Llama-3-8B to produce the rationale and answer.</span>
    </li>
  </ol>
  <figcaption>Training pipeline based on Sections III and IV of the paper.</figcaption>
</figure>

### Training context construction

Each VMHQA training example consists of a question $$q$$, a context $$C$$, a reasoning rationale $$r$$, and the correct option $$a \in \{A,B,C,D\}$$. For each question, we sample two supporting passages from other questions as distractors. We include the question’s own supporting passage $$d^*$$, called the *oracle*, with probability $$p=0.8$$:

$$
C =
\begin{cases}
\{d^*\} \cup D_{\mathrm{dist}}, & \text{with probability } p,\\
D_{\mathrm{dist}}, & \text{with probability } 1-p.
\end{cases}
$$

When the oracle is present, the model learns to identify and use the supporting evidence among the distractors. When the context contains only distractors, the model learns to recognize that the supplied passages lack the required evidence and to rely on its internal knowledge.

### Reasoning distillation

GPT-5 receives the question, the sampled context, and the correct option when generating a training rationale. The instruction asks the teacher to identify what the question requires, quote relevant evidence when available, assess the answer options, and explain why the correct option follows. Supporting excerpts are reproduced verbatim between `<#begin_quote>` and `<#end_quote>`. When the context lacks supporting evidence, the rationale acknowledges its absence.

### Supervised fine-tuning with LoRA

We fine-tune Llama-3-8B with LoRA to generate the rationale followed by the answer. Given the instruction, question, and context, the model predicts the target sequence $$y_i=[r_i,a_i]$$. Completion-only masking excludes the prompt tokens from the loss:

$$
\mathcal{L}_i(\theta)
= -\sum_{t=1}^{|y_i|}
\log P_\theta(y_{i,t}\mid y_{i,<t},\mathcal{T},q_i,C_i).
$$

This objective trains the student to produce both the reasoning rationale and the final multiple-choice answer.

## Experimental Setup

### Evaluation metrics and models

We use **Accuracy** as the primary metric and compute macro-averaged Precision, Recall, and F1 across the four answer options (A–D). Each option contributes equally to these macro averages. Llama-3-8B is the backbone for RAFT and the direct fine-tuning baseline. We evaluate both prompting baselines on Llama-3-8B, Llama-3-70B, and Gemma-2-9B.

### Baselines

- **Direct supervised fine-tuning with provided context (DSF).** Train Llama-3-8B to predict the correct option from the question and context, $$f(q,C) \rightarrow a$$. This ablation measures the contribution of training on reasoning rationales.
- **Zero-Context CoT.** Prompt the model with the question and answer options to generate a rationale and select an option, $$f(q) \rightarrow (r,a)$$, using its internal knowledge.
- **Provided-Context CoT.** Prompt the model with the question, answer options, and oracle-and-distractor context to generate a rationale and select an option, $$f(q,C) \rightarrow (r,a)$$. This zero-shot baseline measures how well the model uses the supplied evidence in the presence of distractors.

### VMHQA dataset

VMHQA provides native supporting evidence for each Vietnamese multiple-choice medical question. We use one of its supporting passages as the oracle document $$d_i^*$$ for each question. The dataset contains **9,056 questions**, with **8,049 for training** and **1,007 for testing**. The table reports counts and percentages by correct answer option within each split.

| Correct answer | Train              | Test               | Total              |
| -------------- | -----------------: | -----------------: | -----------------: |
| Option A       | 2,696 (33.49%)     | 350 (34.76%)       | 3,046 (33.63%)     |
| Option B       | 1,885 (23.42%)     | 231 (22.94%)       | 2,116 (23.37%)     |
| Option C       | 1,861 (23.12%)     | 212 (21.05%)       | 2,073 (22.89%)     |
| Option D       | 1,607 (19.97%)     | 214 (21.25%)       | 1,821 (20.11%)     |
| **Total**      | **8,049 (100.0%)** | **1,007 (100.0%)** | **9,056 (100.0%)** |

### Training and evaluation contexts
{: #evaluation}

For RAFT training, we sample two distractors from the native supporting passages of other questions and include the question’s own oracle with probability $$p=0.8$$. The distractors come from the same benchmark and share its clinical vocabulary.

At test time, each context-based method receives the same three passages for a given question: one oracle and two sampled distractors. This fixed oracle-context protocol supplies the evidence directly so the evaluation measures how well models use that evidence independently of retrieval quality. Zero-Context CoT receives the question and answer options.

## Results

Table III of the paper reports the following test results for the Llama-3-8B backbone.

| Method                                   | Accuracy   | Macro-F1   |
| ---------------------------------------- | ---------- | ---------- |
| Zero-Context CoT                         | 72.59%     | 72.71%     |
| Provided-Context CoT                     | 74.88%     | 78.73%     |
| Direct fine-tuning with provided context | 91.66%     | 91.59%     |
| **RAFT with reasoning distillation**     | **93.64%** | **93.56%** |

RAFT improved Accuracy by **18.76 percentage points** over Provided-Context CoT and by **1.98 percentage points** over direct fine-tuning on the same backbone.

### Detailed results

Table III compares all eight configurations on the VMHQA test set. **R** and **P** denote recall and precision for each answer option. All values are percentages, and bold marks the highest value in each metric column.

<p class="publication-table-hint" hidden>Scroll horizontally to see all columns.</p>
<div class="publication-table-scroll" role="region" aria-label="Detailed VMHQA results table" tabindex="0">
  <table class="publication-results-table">
    <caption>Overall performance on the VMHQA test set</caption>
    <colgroup span="2"></colgroup>
    <colgroup span="2"></colgroup>
    <colgroup span="2"></colgroup>
    <colgroup span="2"></colgroup>
    <colgroup span="2"></colgroup>
    <colgroup span="2"></colgroup>
    <thead>
      <tr>
        <th rowspan="2" scope="col">Method</th>
        <th rowspan="2" scope="col">Backbone</th>
        <th colspan="2" scope="colgroup">Option A</th>
        <th colspan="2" scope="colgroup">Option B</th>
        <th colspan="2" scope="colgroup">Option C</th>
        <th colspan="2" scope="colgroup">Option D</th>
        <th rowspan="2" scope="col">Macro-F1</th>
        <th rowspan="2" scope="col">Accuracy</th>
      </tr>
      <tr>
        <th scope="col"><abbr title="Recall">R</abbr></th>
        <th scope="col"><abbr title="Precision">P</abbr></th>
        <th scope="col"><abbr title="Recall">R</abbr></th>
        <th scope="col"><abbr title="Precision">P</abbr></th>
        <th scope="col"><abbr title="Recall">R</abbr></th>
        <th scope="col"><abbr title="Precision">P</abbr></th>
        <th scope="col"><abbr title="Recall">R</abbr></th>
        <th scope="col"><abbr title="Precision">P</abbr></th>
      </tr>
    </thead>
    <tbody>
      <tr class="publication-results-best">
        <th scope="row">Ours (RAFT)</th>
        <td>Llama-3-8B</td>
        <td><strong>95.14</strong></td><td><strong>94.87</strong></td>
        <td><strong>93.51</strong></td><td><strong>93.10</strong></td>
        <td><strong>91.51</strong></td><td>93.27</td>
        <td><strong>93.46</strong></td><td><strong>93.90</strong></td>
        <td><strong>93.56</strong></td><td><strong>93.64</strong></td>
      </tr>
      <tr>
        <th scope="row">DSF with provided context</th>
        <td>Llama-3-8B</td>
        <td>94.57</td><td>89.70</td><td>89.18</td><td>92.79</td>
        <td>89.62</td><td>93.14</td><td>91.59</td><td>92.45</td>
        <td>91.59</td><td>91.66</td>
      </tr>
    </tbody>
    <tbody>
      <tr>
        <th rowspan="3" scope="rowgroup">Provided-Context baseline</th>
        <td>Llama-3-8B</td>
        <td>79.71</td><td>82.79</td><td>72.73</td><td>80.00</td>
        <td>77.36</td><td>89.62</td><td>66.82</td><td>84.12</td>
        <td>78.73</td><td>74.88</td>
      </tr>
      <tr>
        <td>Llama-3-70B</td>
        <td>90.86</td><td>82.17</td><td>87.45</td><td>83.13</td>
        <td>81.60</td><td><strong>95.58</strong></td><td>84.11</td><td>92.31</td>
        <td>86.90</td><td>86.96</td>
      </tr>
      <tr>
        <td>Gemma-2-9B</td>
        <td>57.43</td><td>93.49</td><td>57.58</td><td>79.17</td>
        <td>57.08</td><td>70.76</td><td>51.40</td><td>78.01</td>
        <td>65.75</td><td>56.11</td>
      </tr>
    </tbody>
    <tbody>
      <tr>
        <th rowspan="3" scope="rowgroup">Zero-Context baseline</th>
        <td>Llama-3-8B</td>
        <td>80.00</td><td>73.49</td><td>67.97</td><td>70.40</td>
        <td>70.75</td><td>72.82</td><td>67.29</td><td>80.45</td>
        <td>72.71</td><td>72.59</td>
      </tr>
      <tr>
        <td>Llama-3-70B</td>
        <td>91.14</td><td>79.55</td><td>77.92</td><td>81.45</td>
        <td>77.36</td><td>89.62</td><td>79.44</td><td>88.54</td>
        <td>82.85</td><td>82.72</td>
      </tr>
      <tr>
        <td>Gemma-2-9B</td>
        <td>55.43</td><td>79.18</td><td>68.40</td><td>73.15</td>
        <td>72.64</td><td>53.66</td><td>74.30</td><td>77.18</td>
        <td>68.34</td><td>66.04</td>
      </tr>
    </tbody>
  </table>
</div>

## Qualitative Analysis and Case Study

Figures 1 and 2 compare RAFT with two baselines on VMHQA examples. The questions, answer choices, evidence excerpts, and predictions are shown below.

<section class="publication-case site-card" aria-labelledby="mapr-over-extrapolation">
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
    <div class="site-card">
      <dt>Provided-Context CoT</dt>
      <dd><strong>Option D — incorrect</strong></dd>
      <dd lang="vi"><q>...cần được điều trị càng sớm càng tốt bởi các chuyên gia y tế. Tuy nhiên, văn bản không đề cập cụ thể về loại chuyên gia y tế nào nên điều trị hội chứng này... Vì vậy, chúng ta có thể kết luận rằng lựa chọn chính xác là D.</q></dd>
    </div>
    <div class="site-card">
      <dt>RAFT</dt>
      <dd><strong>Option A — correct</strong></dd>
      <dd lang="vi"><q>... Câu này nêu rõ việc điều trị cần càng sớm càng tốt... Lựa chọn A khớp hoàn toàn với câu trích dẫn. Các lựa chọn B, C, D không được đề cập... Lựa chọn đúng là A.</q></dd>
    </div>
  </dl>
  <p>The baseline extracts the timing phrase but selects a specific type of clinician. RAFT links the timing phrase to option A and rules out the clinician types absent from the passage.</p>
</section>

<section class="publication-case site-card" aria-labelledby="mapr-context-discrimination">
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
    <div class="site-card">
      <dt>Direct fine-tuning with provided context (DSF)</dt>
      <dd><strong>Option D — incorrect</strong></dd>
    </div>
    <div class="site-card">
      <dt>RAFT</dt>
      <dd><strong>Option A — correct</strong></dd>
    </div>
  </dl>
  <p>RAFT selects the option that matches <q lang="vi">thoát khỏi nghiện ngập</q>. The DSF baseline instead selects the option that describes a temporary effect.</p>
</section>
