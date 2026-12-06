const publicationIndex = document.querySelector(".publication-index");

if (publicationIndex) {
  const filter = publicationIndex.querySelector("#bibsearch");
  if (filter) filter.placeholder = "Title, author, or venue";

  for (const links of publicationIndex.querySelectorAll(".bibliography > li .links")) {
    const publication = links.parentElement;
    const externalLinks = [...links.querySelectorAll("a[href]")];
    for (const link of externalLinks) link.removeAttribute("role");

    const paper = externalLinks.find((link) => link.textContent.trim() === "HTML");
    if (paper) {
      paper.textContent = "Paper";
      paper.classList.add("publication-index__paper");
      links.prepend(paper);
      for (const link of externalLinks) {
        if (link !== paper && link.href === paper.href && link.textContent.trim() === "DOI") link.remove();
      }
    }

    for (const [kind, label] of [
      ["abstract", "Abstract"],
      ["bibtex", "BibTeX"],
    ]) {
      const trigger = links.querySelector(`a.${kind}`);
      const panel = publication.querySelector(`div.${kind}.hidden`);
      if (!trigger || !panel) continue;

      trigger.textContent = label;
      trigger.tabIndex = 0;
      panel.id = `${publication.id}-${kind}`;
      trigger.setAttribute("aria-controls", panel.id);

      const updateState = () => trigger.setAttribute("aria-expanded", String(panel.classList.contains("open")));
      new MutationObserver(updateState).observe(panel, { attributes: true, attributeFilter: ["class"] });
      updateState();

      trigger.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          trigger.click();
        }
      });
    }
  }
}
