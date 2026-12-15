for (const publicationIndex of document.querySelectorAll(".publication-index")) {
  const filter = publicationIndex.querySelector("#bibsearch");
  if (filter) filter.placeholder = "Title, author, or venue";

  for (const row of publicationIndex.querySelectorAll("ol.bibliography > li > .row")) {
    const publication = row.querySelector(":scope > [id]");
    if (!publication) continue;

    const venue = row.querySelector(":scope > .abbr abbr");
    const title = publication.querySelector(".title");
    if (venue && title) {
      venue.classList.remove("rounded", "w-100");
      title.prepend(venue, " ");
    }

    const links = publication.querySelector(".links");
    if (!links) continue;

    const externalLinks = [...links.querySelectorAll("a[href]")];
    for (const link of externalLinks) link.removeAttribute("role");

    const paper = externalLinks.find((link) => link.textContent.trim() === "HTML");
    if (paper) {
      paper.textContent = "Paper";
      for (const link of externalLinks) {
        if (link !== paper && link.href === paper.href && link.textContent.trim() === "DOI") link.remove();
      }
    }

    const controls = [];
    for (const [kind, label] of [
      ["abstract", "Abstract"],
      ["bibtex", "BibTeX"],
    ]) {
      const trigger = links.querySelector(`a.${kind}`);
      const panel = publication.querySelector(`div.${kind}.hidden`);
      if (!trigger || !panel) continue;

      controls.push(trigger);
      trigger.setAttribute("aria-label", label);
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

    if (paper) controls.push(paper);
    links.prepend(...controls);
  }
}
