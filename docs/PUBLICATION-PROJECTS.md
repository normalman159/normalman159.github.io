# Publication project pages

Create `_research/<slug>.md` with `layout: publication-project`. Jekyll publishes it at `/research/<slug>/`. The layout provides the title, author list, resource links, optional teaser, abstract and BibTeX section. Use the Markdown body for sections such as Method, Results and Limitations when the paper calls for them. Start body headings at `##`.

```markdown
---
layout: publication-project
title: Paper title
description: A short summary for page metadata.
abstract: >
  The paper abstract goes here. Markdown formatting is supported.
authors:
  - name: First Author
    url: /
    equal_contribution: true
  - name: Second Author
    equal_contribution: true
affiliations:
  - University or Lab
venue: Conference name and year
resources:
  - label: Code
    url: https://github.com/example/project
teaser_image: /assets/img/research/paper/teaser.png
teaser_alt: Describe what the figure shows.
teaser_caption: Explain how the figure relates to the paper.
citation:
  type: inproceedings
  key: author2026paper
  authors: Author, First and Author, Second
  booktitle: Full proceedings title
  year: 2026
  doi: 10.0000/example
---

## Method

Describe the method and point readers to the key figure or equation.

## Results

Report the setup, metrics and comparisons that support the paper's findings.
```

- Set `paper_url` for an explicit Paper link. The layout falls back to `citation.doi`. Use `resources` for additional links such as Code, Data or Demo.
- Use `description` for page metadata. The layout uses it in the Abstract section if `abstract` is omitted.
- For a video teaser, use `teaser_video` and optionally `teaser_poster` with the path to a preview image. Use `teaser_alt` with an image teaser.
- Include `citation.key` to enable Cite and Copy BibTeX. Set `citation.type` to the BibTeX entry type, such as `article`, and use the corresponding fields. The layout supports `booktitle`, `journal`, `year`, `volume`, `number`, `pages`, `publisher`, `doi`, `url` and `note` alongside `authors`.
- Use Markdown tables for compact results. For wide tables, put the HTML table in a `publication-table-scroll` element with `role="region"`, a descriptive `aria-label` and `tabindex="0"`. Add a caption and give the table the `publication-results-table` class. An optional `<p class="publication-table-hint" hidden>` immediately before the region appears when its table overflows.
- To link the page from Publications, add `website={/research/<slug>/}` to the corresponding entry in `_bibliography/papers.bib`.

See the [Vietnamese Medical QA source](../_research/vietnamese-medical-qa.md) for the wide table, a numbered pipeline and side-by-side case comparisons.
