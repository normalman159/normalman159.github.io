const citation = document.querySelector("#bibtex-code");
const copyButton = document.querySelector("[data-copy-bibtex]");
const copyStatus = document.querySelector(".publication-copy-status");

if (citation && copyButton && copyStatus) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent.trim());
      copyStatus.textContent = "BibTeX copied.";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(citation);
      selection.removeAllRanges();
      selection.addRange(range);
      copyStatus.textContent = "BibTeX selected. Copy it using your browser.";
    }
  });
}

if ("ResizeObserver" in window) {
  const tableObserver = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      const canScroll = target.scrollWidth > target.clientWidth;
      target.tabIndex = canScroll ? 0 : -1;

      const hint = target.previousElementSibling;
      if (hint?.classList.contains("publication-table-hint")) {
        hint.hidden = !canScroll;
      }
    }
  });

  document.querySelectorAll(".publication-project .publication-table-scroll").forEach((region) => tableObserver.observe(region));
}
